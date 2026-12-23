#!/usr/bin/env node
/**
 * Epic 免费游戏自动领取（无第三方依赖，Node 20+）
 *
 * 用法：
 *   node projects/epic-free-games/claim.mjs              # 领取本周免费游戏
 *   node projects/epic-free-games/claim.mjs --dry-run    # 只检查，不领取
 *   node projects/epic-free-games/claim.mjs --probe      # 只打印当前免费游戏清单
 *   node projects/epic-free-games/claim.mjs --out data/claim-status.json
 *
 * 环境变量：
 *   EPIC_REFRESH_TOKEN  首次授权拿到的 refresh_token（放仓库 Secret）
 *   EPIC_SESSION_FILE   轮换后的 token 落地文件（默认 .claim-session/session.json，由 Actions 缓存保存）
 *   EPIC_COUNTRY        覆盖地区（默认读账号地区，再退回 CN）
 *
 * 输出：data/claim-status.json，供网页展示领取状态。
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

// Epic Games Launcher 使用的公开 OAuth 客户端（Legendary 等客户端同样使用）
const CLIENT_ID = "34a02cf8f4414e29b15921876da36f9a";
const CLIENT_SECRET = "daafbccc737745039dffe53d94fc76cf";
const BASIC = `Basic ${Buffer.from(`${CLIENT_ID}:${CLIENT_SECRET}`).toString("base64")}`;

const ACCOUNT_BASE = "https://account-public-service-prod03.ol.epicgames.com";
const ENTITLEMENT_BASE = "https://entitlement-public-service-prod08.ol.epicgames.com";
const ENTITLEMENT_FALLBACK = "https://entitlements-public-service-prod06.ol.epicgames.com";
const ORDER_BASE = "https://orderprocessor-public-service-ecomprod01.ol.epicgames.com";
const STORE_BASE = "https://store-site-backend-static-ipv4.ak.epicgames.com";
const UA = "UELauncher/18.0.0 epic-free-games-claimer/1.0";

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function arg(name, fallback = null) {
  const i = process.argv.indexOf(`--${name}`);
  return i > -1 && process.argv[i + 1] ? process.argv[i + 1] : fallback;
}
const flag = (name) => process.argv.includes(`--${name}`);

const OUT = resolve(process.cwd(), arg("out", "projects/epic-free-games/data/claim-status.json"));
const DRY_RUN = flag("dry-run");
const PROBE = flag("probe");

async function request(url, options = {}, timeout = 30000) {
  let res;
  const method = String(options.method ?? "GET").toUpperCase();
  for (let attempt = 0; ; attempt++) {
    try {
      res = await fetch(url, { ...options, signal: AbortSignal.timeout(timeout) });
      break;
    } catch (err) {
      // 只对幂等请求重试，避免重复下单
      if (method !== "GET" || attempt >= 2) throw err;
      await sleep(1500 * (attempt + 1));
    }
  }
  const text = await res.text();
  let body = text;
  try {
    body = text ? JSON.parse(text) : null;
  } catch {
    /* 保留原始文本 */
  }
  return { res, body };
}

function shortError(body) {
  const text = typeof body === "string" ? body : JSON.stringify(body ?? {});
  return String(text).replace(/\s+/g, " ").slice(0, 300);
}

/* ---------------------------------------------------------------- 登录 */

const SESSION_FILE = resolve(process.cwd(), process.env.EPIC_SESSION_FILE || ".claim-session/session.json");

function readSessionFile() {
  try {
    const json = JSON.parse(readFileSync(SESSION_FILE, "utf8"));
    return json?.refresh_token ? json : null;
  } catch {
    return null;
  }
}

function writeSessionFile(session) {
  if (!session?.refresh_token) return;
  try {
    mkdirSync(dirname(SESSION_FILE), { recursive: true });
    writeFileSync(
      SESSION_FILE,
      `${JSON.stringify({ refresh_token: session.refresh_token, account_id: session.account_id, savedAt: new Date().toISOString() }, null, 2)}\n`,
      "utf8",
    );
  } catch (err) {
    console.warn(`[session] 无法写入 ${SESSION_FILE}: ${err.message}`);
  }
}

async function refreshTokenToken(refreshToken) {
  const body = new URLSearchParams({ grant_type: "refresh_token", refresh_token: refreshToken, token_type: "eg1" });
  const { res, body: json } = await request(`${ACCOUNT_BASE}/account/api/oauth/token`, {
    method: "POST",
    headers: { authorization: BASIC, "content-type": "application/x-www-form-urlencoded", "user-agent": UA },
    body,
  });
  if (!res.ok) throw new Error(`refresh_token 登录失败 HTTP ${res.status}: ${shortError(json)}`);
  return json;
}

async function login() {
  const cached = readSessionFile();
  const fromSecret = (process.env.EPIC_REFRESH_TOKEN || "").trim();
  const refreshToken = cached?.refresh_token || fromSecret;
  if (!refreshToken) return { session: null, source: null };

  const session = await refreshTokenToken(refreshToken);
  if (session.refresh_token && session.refresh_token !== refreshToken) writeSessionFile(session);
  return { session, source: cached ? "cache" : "secret" };
}

async function fetchAccountInfo(session) {
  const { res, body } = await request(`${ACCOUNT_BASE}/account/api/public/account/${session.account_id}`, {
    headers: { authorization: `bearer ${session.access_token}`, "user-agent": UA },
  });
  return res.ok && body && typeof body === "object" ? body : {};
}

/* ------------------------------------------------------------ 免费游戏 */

function pickSlug(item) {
  const SLUG_OK = (s) => s && typeof s === "string" && !s.startsWith("[") && !/^[0-9a-f]{20,}$/i.test(s);
  const fromMappings = (list) =>
    (list ?? []).find((m) => m?.pageType === "productHome" && SLUG_OK(m.pageSlug))?.pageSlug ??
    (list ?? []).find((m) => SLUG_OK(m?.pageSlug))?.pageSlug;
  return (
    fromMappings(item?.catalogNs?.mappings) ??
    fromMappings(item?.offerMappings) ??
    (typeof item?.productSlug === "string" && SLUG_OK(item.productSlug)
      ? item.productSlug.replace(/\/home$/, "")
      : null) ??
    (SLUG_OK(item?.urlSlug) ? item.urlSlug : null)
  );
}

function extractCurrentOffers(payload, now, country) {
  const locale = country === "CN" ? "zh-CN" : "en-US";
  const elements = payload?.data?.Catalog?.searchStore?.elements ?? [];
  const offers = new Map();

  for (const item of elements) {
    const windows = (item?.promotions?.promotionalOffers ?? []).flatMap((g) => g?.promotionalOffers ?? []);
    const active = windows.find(
      (w) =>
        w?.discountSetting?.discountPercentage === 0 &&
        Date.parse(w.startDate) <= now &&
        now < Date.parse(w.endDate),
    );
    if (!active) continue;
    if (!item?.id || !item?.namespace) continue;

    const slug = pickSlug(item);
    const key = `${item.namespace}:${item.id}`;
    if (offers.has(key)) continue;
    offers.set(key, {
      offerId: item.id,
      namespace: item.namespace,
      catalogItemIds: (item.items ?? []).map((x) => x?.id).filter(Boolean),
      title: (item.title ?? slug ?? "未命名").trim(),
      slug,
      storeUrl: slug
        ? `https://store.epicgames.com/${locale}/p/${slug}`
        : `https://store.epicgames.com/${locale}/free-games`,
      startAt: active.startDate,
      endAt: active.endDate,
    });
  }
  return [...offers.values()];
}

async function discoverOffers(country) {
  const locale = country === "CN" ? "zh-CN" : "en-US";
  const url = new URL(`${STORE_BASE}/freeGamesPromotions`);
  url.searchParams.set("locale", locale);
  url.searchParams.set("country", country);
  url.searchParams.set("allowCountries", country);
  const { res, body } = await request(url, { headers: { "user-agent": UA } });
  if (!res.ok) throw new Error(`免费游戏列表获取失败 HTTP ${res.status}`);
  return extractCurrentOffers(body, Date.now(), country);
}

/* -------------------------------------------------------------- 库与领取 */

async function fetchEntitlements(session) {
  const id = session.account_id;
  const endpoints = [
    `${ENTITLEMENT_BASE}/entitlement/api/account/${id}/entitlements`,
    `${ENTITLEMENT_FALLBACK}/entitlements/api/v2/account/${id}/entitlements`,
  ];
  let lastError = "";
  for (const endpoint of endpoints) {
    try {
      const all = [];
      for (let start = 0; start < 10000; start += 1000) {
        const url = new URL(endpoint);
        url.searchParams.set("start", String(start));
        url.searchParams.set("count", "1000");
        const { res, body } = await request(url, {
          headers: { authorization: `bearer ${session.access_token}`, "user-agent": UA },
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}: ${shortError(body)}`);
        const page = Array.isArray(body) ? body : (body?.entitlements ?? []);
        all.push(...page);
        if (page.length < 1000) return all;
      }
      return all;
    } catch (err) {
      lastError = String(err?.message ?? err);
    }
  }
  throw new Error(`游戏库读取失败：${lastError}`);
}

function isOwned(offer, entitlements) {
  const ids = new Set([offer.offerId, ...offer.catalogItemIds]);
  return entitlements.some((e) => {
    if (!e || e.status === "REVOKED") return false;
    if (e.catalogItemId && ids.has(e.catalogItemId)) return true;
    // Epic 偶尔不下发 catalogItemId，此时按促销命名空间判定
    return e.namespace === offer.namespace && !e.catalogItemId;
  });
}

async function quickPurchase(session, offer, country) {
  const locale = country === "CN" ? "zh-CN" : "en-US";
  const url = new URL(`${ORDER_BASE}/orderprocessor/api/shared/accounts/${session.account_id}/orders/quickPurchase`);
  url.searchParams.set("country", country);
  url.searchParams.set("locale", locale);
  const payload = {
    salesChannel: "Launcher-purchase-client",
    entitlementSource: "Launcher-purchase-client",
    returnSplitPaymentItems: false,
    lineOffers: [{ offerId: offer.offerId, quantity: 1, namespace: offer.namespace }],
  };

  for (let attempt = 0; attempt < 3; attempt++) {
    const { res, body } = await request(url, {
      method: "POST",
      headers: { authorization: `bearer ${session.access_token}`, "content-type": "application/json", "user-agent": UA },
      body: JSON.stringify(payload),
    });
    if (res.status === 429) {
      const wait = Math.min(Number(res.headers.get("retry-after") || 10), 60);
      console.log(`[rate] 被限流，${wait}s 后重试`);
      await sleep(wait * 1000);
      continue;
    }
    if (!res.ok) throw new Error(`领取请求失败 HTTP ${res.status}: ${shortError(body)}`);
    return body;
  }
  throw new Error("领取请求连续被限流");
}

async function waitForOwnership(session, offer, attempts = 8) {
  for (let i = 0; i < attempts; i++) {
    if (isOwned(offer, await fetchEntitlements(session))) return true;
    if (i + 1 < attempts) await sleep(3000);
  }
  return false;
}

/* ---------------------------------------------------------------- 主流程 */

function maskName(name) {
  const s = String(name ?? "").trim();
  if (!s) return "";
  if (s.length <= 2) return `${s[0]}*`;
  return `${s[0]}***${s[s.length - 1]}`;
}

function writeSummaryMarkdown(status) {
  const file = process.env.GITHUB_STEP_SUMMARY;
  if (!file) return;
  const lines = [
    `## Epic 自动领取 · ${status.generatedAt}`,
    "",
    status.configured
      ? `账号：${status.account?.masked || "已登录"} · 地区：${status.country}`
      : "未配置 EPIC_REFRESH_TOKEN，跳过领取。",
    "",
    "| 游戏 | 状态 | 说明 |",
    "| --- | --- | --- |",
    ...(status.results ?? []).map(
      (r) => `| ${r.title} | ${r.statusText} | ${(r.message ?? "").replace(/\|/g, "\\|")} |`,
    ),
  ];
  try {
    writeFileSync(file, `${lines.join("\n")}\n`, { flag: "a" });
  } catch {
    /* 忽略 */
  }
}

const STATUS_TEXT = {
  claimed: "已领取",
  owned: "已在库中",
  manual: "需手动确认",
  failed: "领取失败",
  skipped: "跳过",
};

function loadPrevious(outPath) {
  try {
    return JSON.parse(readFileSync(outPath, "utf8"));
  } catch {
    return null;
  }
}

async function main() {
  const startedAt = new Date();

  if (PROBE) {
    const country = (arg("country") || process.env.EPIC_COUNTRY || "CN").toUpperCase();
    const offers = await discoverOffers(country);
    console.log(JSON.stringify({ country, count: offers.length, offers }, null, 2));
    return 0;
  }

  const previous = loadPrevious(OUT);
  const runUrl = process.env.GITHUB_RUN_ID
    ? `${process.env.GITHUB_SERVER_URL || "https://github.com"}/${process.env.GITHUB_REPOSITORY}/actions/runs/${process.env.GITHUB_RUN_ID}`
    : "";

  const base = {
    site: "epic-free-games-claim",
    generatedAt: startedAt.toISOString(),
    configured: false,
    dryRun: DRY_RUN,
    account: null,
    country: null,
    runUrl,
    results: [],
    summary: { checked: 0, claimed: 0, owned: 0, failed: 0, manual: 0 },
  };

  let session = null;
  let source = null;
  try {
    ({ session, source } = await login());
  } catch (err) {
    const message = String(err?.message ?? err);
    console.error(`[auth] ${message}`);
    base.results = [{ title: "登录", status: "failed", statusText: STATUS_TEXT.failed, message }];
    base.summary.failed = 1;
    base.error = message;
    finish(base, previous);
    return 2; // 登录失效时让工作流变红，方便收到通知
  }

  if (!session) {
    console.log("[auth] 未配置 EPIC_REFRESH_TOKEN，只生成占位状态。");
    base.results = [
      {
        title: "自动领取未开启",
        status: "skipped",
        statusText: STATUS_TEXT.skipped,
        message: "在仓库 Secrets 里添加 EPIC_REFRESH_TOKEN 后即可每天自动领取。",
      },
    ];
    finish(base, previous);
    return 0;
  }

  base.configured = true;
  const info = await fetchAccountInfo(session);
  base.account = { displayName: info.displayName ?? session.displayName ?? "", masked: maskName(info.displayName ?? session.displayName) };
  const country = (arg("country") || process.env.EPIC_COUNTRY || info.country || session.country || "CN").toUpperCase();
  base.country = country;
  console.log(`[auth] 通过 ${source} 登录：${base.account.masked || "未知账号"}，地区 ${country}`);

  let offers = [];
  try {
    offers = await discoverOffers(country);
    console.log(`[discover] ${offers.length} 款正在免费：${offers.map((o) => o.title).join("、") || "（无）"}`);
  } catch (err) {
    const message = String(err?.message ?? err);
    base.error = message;
    base.results = [{ title: "免费游戏列表", status: "failed", statusText: STATUS_TEXT.failed, message }];
    base.summary.failed = 1;
    finish(base, previous);
    return 0;
  }

  let entitlements = [];
  try {
    entitlements = await fetchEntitlements(session);
    console.log(`[library] 游戏库 ${entitlements.length} 项`);
  } catch (err) {
    console.warn(`[library] ${err.message}`);
  }

  for (const offer of offers) {
    const entry = {
      offerId: offer.offerId,
      title: offer.title,
      endAt: offer.endAt,
      storeUrl: offer.storeUrl,
      status: "failed",
      statusText: STATUS_TEXT.failed,
      method: null,
      message: "",
    };
    base.summary.checked++;

    if (entitlements.length && isOwned(offer, entitlements)) {
      entry.status = "owned";
      entry.statusText = STATUS_TEXT.owned;
      entry.method = "existing";
      console.log(`[owned] ${offer.title}`);
      base.results.push(entry);
      continue;
    }

    if (DRY_RUN) {
      entry.status = "skipped";
      entry.statusText = STATUS_TEXT.skipped;
      entry.message = "dry-run：未执行领取";
      base.results.push(entry);
      continue;
    }

    try {
      const result = await quickPurchase(session, offer, country);
      const state = result?.quickPurchaseStatus ?? "UNKNOWN";
      if (state === "CHECKOUT") {
        entry.status = "manual";
        entry.statusText = STATUS_TEXT.manual;
        entry.message = "Epic 要求走结账页，请在截止前手动点一次“获取”。";
        console.log(`[manual] ${offer.title}: 需要结账确认`);
      } else {
        const ok = await waitForOwnership(session, offer);
        if (ok) {
          entry.status = "claimed";
          entry.statusText = STATUS_TEXT.claimed;
          entry.method = "api";
          console.log(`[claimed] ${offer.title}`);
        } else {
          entry.status = "failed";
          entry.message = `下单返回 ${state}，但游戏库里还没看到，可能延迟，稍后重跑一次。`;
          console.warn(`[verify] ${offer.title}: ${entry.message}`);
        }
      }
    } catch (err) {
      const message = String(err?.message ?? err);
      if (/code_redemption_only|Code Redemption Service/i.test(message)) {
        // Epic 把这个促销标成“只能走兑换码服务”，接口领取被拒，只能去商店页点“获取”
        entry.status = "manual";
        entry.statusText = STATUS_TEXT.manual;
        entry.message = "Epic 限制：该限免只能在商店页面手动点“获取”。";
        console.log(`[manual] ${offer.title}: 接口被 Epic 限制，需商店页手动领取`);
      } else {
        entry.message = message;
        console.warn(`[fail] ${offer.title}: ${message}`);
      }
    }

    const summaryKey = { claimed: "claimed", owned: "owned", manual: "manual", failed: "failed" }[entry.status];
    if (summaryKey) base.summary[summaryKey]++;
    base.results.push(entry);
    await sleep(800);
  }

  finish(base, previous);
  return 0;
}

function finish(status, previous) {
  const runs = Array.isArray(previous?.runs) ? previous.runs : [];
  if (status.configured) {
    runs.unshift({
      at: status.generatedAt,
      claimed: status.summary.claimed,
      owned: status.summary.owned,
      failed: status.summary.failed,
      manual: status.summary.manual,
      titles: status.results.filter((r) => r.status === "claimed").map((r) => r.title),
    });
  }
  status.runs = runs.slice(0, 14);
  status.note = "由 GitHub Actions 每天自动运行；领取结果以 Epic 账号游戏库为准。";

  // 演练模式不覆盖线上真实状态
  const outPath = status.dryRun ? OUT.replace(/\.json$/i, ".dry.json") : OUT;
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, `${JSON.stringify(status, null, 2)}\n`, "utf8");
  console.log(
    `[write] ${outPath} → 领取 ${status.summary.claimed} / 已有 ${status.summary.owned} / 需手动 ${status.summary.manual} / 失败 ${status.summary.failed}`,
  );
  writeSummaryMarkdown(status);
}

main()
  .then((code) => process.exit(Number(code) || 0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
