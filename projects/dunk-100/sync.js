/* 起跳日记 · 跨设备同步（附加模块，不改动 app.js 的渲染与打卡逻辑）
 *
 * 记录集中保存在本仓库的 projects/dunk-100/data/records.json：
 *   · 任何设备打开页面都会自动读取最新记录（仓库公开，只读无需令牌）
 *   · 想让某台设备上传打卡，在「管理打卡记录 → 跨设备同步」里粘贴一次 GitHub 令牌
 * 冲突处理：每条记录带 updatedAt，取较新的一份；推送前先合并，写冲突时重取再合并。
 */
'use strict';
(() => {
  const PREFIX = 'airtime100.20261215.';
  const CFG_KEY = 'airtime100.sync.v1';
  const TAKE_AT = PREFIX + 'takeoff.updatedAt';
  const API = 'https://api.github.com';
  const DEFAULTS = {
    owner: 'wlzts',
    repo: 'AI_Page_Github',
    branch: 'main',
    path: 'projects/dunk-100/data/records.json',
    token: ''
  };
  const STATUS = ['完成', '调整', '跳过'];
  const state = { busy: false, at: 0, sha: null, mode: 'idle', error: '', pending: 0 };
  let pushTimer = null;

  /* ---------- 基础工具 ---------- */
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const readCfg = () => { try { return { ...DEFAULTS, ...(JSON.parse(localStorage.getItem(CFG_KEY) || '{}') || {}) }; } catch { return { ...DEFAULTS }; } };
  const saveCfg = c => { try { localStorage.setItem(CFG_KEY, JSON.stringify(c)); } catch {} };
  const readLog = day => { try { const raw = localStorage.getItem(PREFIX + 'log.' + day); return raw ? JSON.parse(raw) : null; } catch { return null; } };
  const writeLog = (day, rec) => { try { localStorage.setItem(PREFIX + 'log.' + day, JSON.stringify(rec)); } catch {} };
  const readTakeoff = () => { try { return JSON.parse(localStorage.getItem(PREFIX + 'takeoff') || 'null'); } catch { return null; } };
  const takeoffAt = () => Number(localStorage.getItem(TAKE_AT) || 0) || 0;
  const nowText = () => new Date().toLocaleString('zh-CN', { timeZone: 'Asia/Shanghai', hour12: false });

  const b64encode = text => {
    const bytes = new TextEncoder().encode(text);
    let bin = '';
    for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
    return btoa(bin);
  };
  const b64decode = text => {
    const bin = atob(String(text).replace(/\s+/g, ''));
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  };

  /* ---------- 记录模型 ---------- */
  const emptyRemote = () => ({ format: 'airtime100-sync-v1', updatedAt: 0, takeoff: { value: null, updatedAt: 0 }, records: {} });

  function normalize(raw) {
    const out = emptyRemote();
    if (!raw || typeof raw !== 'object') return out;
    out.updatedAt = Number(raw.updatedAt) || 0;
    if (raw.takeoff && typeof raw.takeoff === 'object') {
      const at = Number(raw.takeoff.updatedAt) || 0;
      if (['onefoot', 'twofoot'].includes(raw.takeoff.value)) out.takeoff = { value: raw.takeoff.value, updatedAt: at };
    } else if (['onefoot', 'twofoot'].includes(raw.takeoff)) {
      out.takeoff = { value: raw.takeoff, updatedAt: out.updatedAt };
    }
    const list = Array.isArray(raw.records) ? raw.records.map(x => [x && x.day, x]) : Object.entries(raw.records || {});
    for (const [key, rec] of list) {
      const day = Number(key);
      if (!Number.isInteger(day) || day < 1 || day > 100 || !rec || !STATUS.includes(rec.status)) continue;
      out.records[day] = {
        status: rec.status,
        note: typeof rec.note === 'string' ? rec.note.slice(0, 600) : '',
        height: String(rec.height ?? ''),
        updatedAt: Number(rec.updatedAt) || 0
      };
    }
    return out;
  }

  /* ---------- GitHub 读写 ---------- */
  const headers = (c, extra) => {
    const h = { Accept: 'application/vnd.github+json', ...extra };
    if (c.token) h.Authorization = 'Bearer ' + c.token;
    return h;
  };
  function explain(status) {
    if (status === 401) return '令牌无效或已过期（401）';
    if (status === 403) return '令牌没有这个仓库的写入权限（403）';
    if (status === 404) return '仓库、分支或文件路径不对，或令牌无权限（404）';
    if (status === 409 || status === 422) return '同步冲突（' + status + '）';
    if (status === 429) return '请求太频繁，稍后再试（429）';
    return 'GitHub 返回 ' + status;
  }
  async function ghRead(c) {
    const url = `${API}/repos/${c.owner}/${c.repo}/contents/${c.path}?ref=${encodeURIComponent(c.branch)}&t=${Date.now()}`;
    const res = await fetch(url, { headers: headers(c), cache: 'no-store' });
    if (res.status === 404) return { remote: null, sha: null };
    if (!res.ok) throw new Error(explain(res.status));
    const json = await res.json();
    const text = json.content ? b64decode(json.content) : '';
    return { remote: text.trim() ? normalize(JSON.parse(text)) : emptyRemote(), sha: json.sha };
  }
  async function ghWrite(c, data, sha, message) {
    const body = { message, content: b64encode(JSON.stringify(data, null, 2)), branch: c.branch };
    if (sha) body.sha = sha;
    const res = await fetch(`${API}/repos/${c.owner}/${c.repo}/contents/${c.path}`, {
      method: 'PUT',
      headers: headers(c, { 'Content-Type': 'application/json' }),
      body: JSON.stringify(body)
    });
    if (!res.ok) throw new Error(explain(res.status));
    const json = await res.json();
    return json.content && json.content.sha;
  }

  /* ---------- 合并 ---------- */
  function pullIntoLocal(remote) {
    let changed = false;
    if (remote.takeoff.value && remote.takeoff.updatedAt > takeoffAt()) {
      try { localStorage.setItem(PREFIX + 'takeoff', JSON.stringify(remote.takeoff.value)); localStorage.setItem(TAKE_AT, String(remote.takeoff.updatedAt)); } catch {}
      changed = true;
    }
    for (const [day, rec] of Object.entries(remote.records)) {
      const local = readLog(day);
      const at = rec.updatedAt || 0;
      if (local && (Number(local.updatedAt) || 0) >= at) continue;
      const same = local && local.status === rec.status && String(local.note || '') === rec.note && String(local.height || '') === rec.height;
      writeLog(day, { status: rec.status, note: rec.note, height: rec.height, updatedAt: at });
      if (!same) changed = true;
    }
    return changed;
  }

  function pendingDays(remote) {
    const days = [];
    for (let day = 1; day <= 100; day++) {
      const local = readLog(day);
      if (!local || !STATUS.includes(local.status)) continue;
      const r = remote.records[day];
      const at = Number(local.updatedAt) || 0;
      if (!r) { days.push(day); continue; }
      if (at > (r.updatedAt || 0)) { days.push(day); continue; }
      if (!at && !(r.updatedAt || 0) && (local.status !== r.status || String(local.note || '') !== r.note)) days.push(day);
    }
    return days;
  }

  function buildOut(remote) {
    const now = Date.now();
    const out = { format: 'airtime100-sync-v1', updatedAt: now, takeoff: { ...remote.takeoff }, records: { ...remote.records } };
    const takeoff = readTakeoff(), at = takeoffAt();
    if (['onefoot', 'twofoot'].includes(takeoff) && at >= (out.takeoff.updatedAt || 0)) out.takeoff = { value: takeoff, updatedAt: at || now };
    for (let day = 1; day <= 100; day++) {
      const local = readLog(day);
      if (!local || !STATUS.includes(local.status)) continue;
      let stamp = Number(local.updatedAt) || 0;
      if (!stamp) { stamp = now; writeLog(day, { ...local, updatedAt: stamp }); }
      if (!out.records[day] || stamp >= (out.records[day].updatedAt || 0)) {
        out.records[day] = { status: local.status, note: String(local.note || ''), height: String(local.height || ''), updatedAt: stamp };
      }
    }
    return out;
  }

  /* ---------- 同步主流程 ---------- */
  async function sync(options = {}) {
    if (state.busy) return;
    const c = readCfg();
    state.busy = true;
    paint('同步中…');
    try {
      let { remote, sha } = await ghRead(c);
      let base = remote || emptyRemote();
      const changed = pullIntoLocal(base);
      const pending = pendingDays(base);
      if (c.token && pending.length && options.push !== false) {
        try {
          sha = await ghWrite(c, buildOut(base), sha, '打卡记录同步 ' + nowText());
        } catch (err) {
          if (/409|422/.test(err.message)) {
            const again = await ghRead(c);
            base = again.remote || emptyRemote();
            pullIntoLocal(base);
            sha = await ghWrite(c, buildOut(base), again.sha, '打卡记录同步（合并后）' + nowText());
          } else { throw err; }
        }
      }
      state.sha = sha;
      state.at = Date.now();
      state.error = '';
      state.mode = c.token ? 'rw' : 'ro';
      state.pending = c.token ? 0 : pending.length;
      if (changed) refreshView();
    } catch (err) {
      state.error = (err && err.message) || '同步失败';
      state.mode = 'error';
    } finally {
      state.busy = false;
      paint();
    }
  }

  function schedule(delay = 1400) {
    clearTimeout(pushTimer);
    pushTimer = setTimeout(() => sync(), delay);
  }

  function refreshView() {
    const dialog = document.querySelector('#panel');
    if (dialog && dialog.open) return;
    if (typeof route === 'function') route();
  }

  /* ---------- 状态文案 ---------- */
  function statusText() {
    if (state.busy) return '同步中…';
    if (state.error) return '同步失败：' + state.error;
    if (state.pending) return '本机 ' + state.pending + ' 天记录待上传（填令牌后自动上传）';
    if (!state.at) return '尚未同步';
    const time = new Date(state.at).toLocaleTimeString('zh-CN', { timeZone: 'Asia/Shanghai', hour12: false, hour: '2-digit', minute: '2-digit' });
    return (state.mode === 'rw' ? '已双向同步 ' : '已读取最新 ') + time;
  }
  function paint(forced) {
    const text = forced || statusText();
    const box = document.querySelector('#sync-state');
    if (box) { box.textContent = text; box.dataset.mode = state.error ? 'error' : state.mode; }
    const badge = document.querySelector('#sync-badge');
    if (badge) {
      badge.textContent = forced ? '同步中…' : (state.error ? '同步失败' : state.mode === 'rw' ? '已同步' : '只读');
      badge.dataset.mode = state.error ? 'error' : state.mode;
      badge.title = text + '（点击查看同步设置）';
    }
  }

  /* ---------- 面板 ---------- */
  function panelHTML() {
    const c = readCfg();
    return `<div class="syncsec" id="sync-panel">
      <div class="synctop"><h3>跨设备同步</h3><span id="sync-state" class="syncst"></span></div>
      <p class="sub">记录集中保存在 <code>${esc(c.owner)}/${esc(c.repo)}</code> 的 <code>${esc(c.path)}</code>，手机、平板、电脑打开都是同一份。任何设备都会自动读取最新记录；要让某台设备上传打卡，在下面粘贴一次该仓库的 GitHub 令牌即可。</p>
      <div class="syncrow">
        <button type="button" class="secondary" id="sync-now">立即同步</button>
        <button type="button" class="linkbtn" id="sync-keep">仅保存在本机</button>
      </div>
      <details class="synccfg"><summary>同步设置 / 令牌</summary>
        <div class="syncgrid">
          <label>仓库所有者<input id="sync-owner" value="${esc(c.owner)}" autocomplete="off" spellcheck="false"></label>
          <label>仓库名<input id="sync-repo" value="${esc(c.repo)}" autocomplete="off" spellcheck="false"></label>
          <label>分支<input id="sync-branch" value="${esc(c.branch)}" autocomplete="off" spellcheck="false"></label>
          <label>文件路径<input id="sync-path" value="${esc(c.path)}" autocomplete="off" spellcheck="false"></label>
          <label class="wide">GitHub 令牌<input id="sync-token" type="password" value="${esc(c.token)}" placeholder="github_pat_…（只需 Contents 读写）" autocomplete="off"></label>
        </div>
        <p class="sub">令牌只存在这台设备的浏览器里，不会写进网页；换设备时在新设备再粘一次。仓库是公开的，记录文件也能被他人读到，介意可改用私有仓库。</p>
        <div class="syncrow"><button type="button" class="primary" id="sync-save">保存并同步</button></div>
      </details>
    </div>`;
  }

  function injectPanel() {
    const host = document.querySelector('#dialog-inside');
    if (!host) return;
    if (!document.querySelector('#sync-panel')) {
      host.insertAdjacentHTML('beforeend', panelHTML());
      document.querySelector('#sync-now').onclick = () => sync();
      document.querySelector('#sync-keep').onclick = () => {
        saveCfg({ ...readCfg(), token: '' });
        state.mode = 'ro';
        if (typeof toast === 'function') toast('已清空本机令牌，仍会读取最新记录');
        paint();
      };
      document.querySelector('#sync-save').onclick = () => {
        const pick = id => document.querySelector(id).value.trim();
        saveCfg({
          owner: pick('#sync-owner') || DEFAULTS.owner,
          repo: pick('#sync-repo') || DEFAULTS.repo,
          branch: pick('#sync-branch') || DEFAULTS.branch,
          path: pick('#sync-path').replace(/^\/+/, '') || DEFAULTS.path,
          token: pick('#sync-token')
        });
        if (typeof toast === 'function') toast('同步设置已保存');
        sync();
      };
      hookImport();
      const note = host.querySelector('.manage > p:not(.sub)');
      if (note) note.textContent = '打卡记录保存在本机，并通过下方「跨设备同步」在各设备间共用；导出/导入仍可作为离线备份。';
    }
    paint();
  }

  function hookManage() {
    const btn = document.querySelector('#records');
    if (!btn || btn.dataset.syncHooked) return;
    const original = btn.onclick;
    btn.onclick = ev => {
      if (original) original.call(btn, ev);
      injectPanel();
    };
    btn.dataset.syncHooked = '1';
  }

  function hookImport() {
    const input = document.querySelector('#import');
    if (!input || input.dataset.syncHooked) return;
    const original = input.onchange;
    input.onchange = async ev => {
      if (original) await original.call(input, ev);
      schedule(600);
    };
    input.dataset.syncHooked = '1';
  }

  function mountBadge() {
    const footer = document.querySelector('.footer');
    if (!footer || document.querySelector('#sync-badge')) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'sync-badge';
    btn.className = 'text-btn';
    btn.onclick = () => { const r = document.querySelector('#records'); if (r) r.click(); };
    footer.insertBefore(btn, footer.querySelector('#records'));
    paint();
  }

  /* ---------- 本机改动 → 打时间戳并上传 ---------- */
  document.addEventListener('submit', ev => {
    const form = ev.target;
    if (!form || form.id !== 'check-form') return;
    setTimeout(() => {
      const day = Number(typeof selected !== 'undefined' ? selected : 0);
      if (day >= 1 && day <= 100) {
        const rec = readLog(day);
        if (rec && STATUS.includes(rec.status)) writeLog(day, { ...rec, updatedAt: Date.now() });
      }
      const takeoff = readTakeoff();
      if (['onefoot', 'twofoot'].includes(takeoff)) { try { localStorage.setItem(TAKE_AT, String(Date.now())); } catch {} }
      schedule();
    }, 0);
  }, false);

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) return;
    if (Date.now() - state.at > 60000) sync({ push: false });
  });
  window.addEventListener('online', () => schedule(200));

  /* ---------- 样式 ---------- */
  const CSS = `
  .syncsec{margin-top:18px;border-top:1px solid var(--line);padding-top:15px}
  .synctop{display:flex;align-items:baseline;justify-content:space-between;gap:10px}
  .synctop h3{font-size:15px}
  .syncst{font-size:12px;color:var(--muted);text-align:right}
  .syncst[data-mode=rw]{color:var(--green)}
  .syncst[data-mode=error]{color:#8b391d}
  .syncrow{display:flex;flex-wrap:wrap;align-items:center;gap:9px;margin-top:10px}
  .synccfg{margin-top:12px;font-size:13px}
  .synccfg summary{cursor:pointer;color:var(--accent);font-weight:650}
  .syncgrid{display:grid;grid-template-columns:1fr 1fr;gap:9px 10px;margin:11px 0 4px}
  .syncgrid label{display:grid;gap:4px;font-size:12px;color:var(--muted);font-weight:650}
  .syncgrid label.wide{grid-column:1/-1}
  .syncgrid input{border:1px solid #a4aa9e;border-radius:6px;background:#fff;padding:7px 9px;font-size:14px;width:100%;min-width:0}
  .syncsec code{font-size:12px;background:#efeee6;padding:1px 4px;border-radius:4px;word-break:break-all}
  #sync-badge{font-size:12px;text-decoration:none;color:var(--muted);border:0;background:transparent;padding:6px 1px}
  #sync-badge[data-mode=rw]{color:var(--green)}
  #sync-badge[data-mode=error]{color:#8b391d}
  #notice:not(:empty){bottom:calc(18px + env(safe-area-inset-bottom))}
  @media(max-width:520px){
    .syncgrid{grid-template-columns:1fr}
    .form input,.form select,.form textarea{font-size:16px}
    .footer{flex-wrap:wrap;row-gap:2px}
  }
  `;

  function boot() {
    const style = document.createElement('style');
    style.textContent = CSS;
    document.head.appendChild(style);
    hookManage();
    mountBadge();
    sync();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
