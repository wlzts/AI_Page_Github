#!/usr/bin/env node
/**
 * 一次性授权：换取 Epic 的 refresh_token，之后 GitHub Actions 每天自动领取就用这一串。
 *
 * 用法：node epic-auth.mjs            （双击 setup-auth.cmd 也行）
 *       node epic-auth.mjs --no-open  不自动打开浏览器
 *
 * 流程：打开 Epic 登录页 → 登录 → 页面显示 {"authorizationCode":"..."} → 复制那个值贴回终端。
 */
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { createInterface } from "node:readline/promises";

const CLIENT_ID = "34a02cf8f4414e29b15921876da36f9a";
const CLIENT_SECRET = "daafbccc737745039dffe53d94fc76cf";
const BASIC = `Basic ${Buffer.from(`${CLIENT_ID}:${CLIENT_SECRET}`).toString("base64")}`;
const ACCOUNT_BASE = "https://account-public-service-prod03.ol.epicgames.com";
const UA = "UELauncher/18.0.0 epic-free-games-auth/1.0";

const REDIRECT = `https://www.epicgames.com/id/api/redirect?clientId=${CLIENT_ID}&responseType=code`;
const AUTH_URL = `https://www.epicgames.com/id/login?redirectUrl=${encodeURIComponent(REDIRECT)}`;

const noOpen = process.argv.includes("--no-open");

function openBrowser(url) {
  if (noOpen) return;
  try {
    if (process.platform === "win32") execFileSync("cmd", ["/c", "start", "", url], { stdio: "ignore" });
    else if (process.platform === "darwin") execFileSync("open", [url]);
    else execFileSync("xdg-open", [url], { stdio: "ignore" });
  } catch {
    /* 打不开就让用户手动复制 */
  }
}

function copyToClipboard(text) {
  try {
    if (process.platform === "win32") execFileSync("clip", { input: text });
    else if (process.platform === "darwin") execFileSync("pbcopy", { input: text });
    else execFileSync("xclip", ["-selection", "clipboard"], { input: text });
    return true;
  } catch {
    return false;
  }
}

async function api(url, { method = "GET", headers = {}, body } = {}) {
  const res = await fetch(url, { method, headers, body, signal: AbortSignal.timeout(30000) });
  const text = await res.text();
  let json = text;
  try {
    json = text ? JSON.parse(text) : null;
  } catch {
    /* 原样返回 */
  }
  return { res, json };
}

async function main() {
  console.log("=== Epic 自动领取 · 一次性授权 ===");
  console.log("");
  console.log("1) 浏览器会打开 Epic 登录页（已登录过会直接跳到结果页）：");
  console.log("");
  console.log(AUTH_URL);
  console.log("");
  console.log('2) 登录后页面显示一段 JSON，形如 {"authorizationCode":"xxxxxxxx"}；');
  console.log("   把 authorizationCode 的值复制下来，粘贴到下面。");
  console.log("");

  openBrowser(AUTH_URL);

  const rl = createInterface({ input: process.stdin, output: process.stdout });
  const raw = (await rl.question("authorizationCode: ")).trim();
  rl.close();

  const code = raw.replace(/^.*?"authorizationCode"\s*:\s*"([^"]+)".*$/s, "$1").replace(/^["']|["']$/g, "");
  if (!code) {
    console.error("没有拿到授权码，退出。");
    process.exit(1);
  }

  console.log("\n[1/2] 换取令牌…");
  const token = await api(`${ACCOUNT_BASE}/account/api/oauth/token`, {
    method: "POST",
    headers: { authorization: BASIC, "content-type": "application/x-www-form-urlencoded", "user-agent": UA },
    body: new URLSearchParams({ grant_type: "authorization_code", code, token_type: "eg1" }),
  });
  if (!token.res.ok) {
    console.error(`换取令牌失败 HTTP ${token.res.status}: ${JSON.stringify(token.json)}`);
    console.error("授权码 5 分钟内有效且只能用一次：重新打开上面的链接，再取一次。");
    process.exit(1);
  }
  const session = token.json;
  console.log(`      账号：${session.displayName || session.account_id}（${session.account_id}）`);

  console.log("[2/2] 验证令牌能否刷新…");
  const verify = await api(`${ACCOUNT_BASE}/account/api/oauth/token`, {
    method: "POST",
    headers: { authorization: BASIC, "content-type": "application/x-www-form-urlencoded", "user-agent": UA },
    body: new URLSearchParams({ grant_type: "refresh_token", refresh_token: session.refresh_token, token_type: "eg1" }),
  });
  if (!verify.res.ok) {
    console.error(`刷新验证失败 HTTP ${verify.res.status}: ${JSON.stringify(verify.json)}`);
    process.exit(1);
  }

  // Epic 刷新时可能轮换 token，以最后一次返回的为准
  const finalToken = verify.json?.refresh_token || session.refresh_token;

  writeFileSync(
    "epic-session.local.json",
    `${JSON.stringify(
      {
        displayName: session.displayName,
        account_id: session.account_id,
        refresh_token: finalToken,
        savedAt: new Date().toISOString(),
      },
      null,
      2,
    )}\n`,
    "utf8",
  );

  console.log("");
  console.log("✅ 授权成功。下面这一行就是要填进 GitHub 的密钥（已尝试复制到剪贴板）：");
  console.log("");
  console.log(finalToken);
  console.log("");
  console.log("填法：GitHub 仓库 → Settings → Secrets and variables → Actions → New repository secret");
  console.log("      Name : EPIC_REFRESH_TOKEN");
  console.log("      Secret: 上面那一行");
  console.log("");
  console.log("已同时保存到 epic-session.local.json（本地留档，别提交到仓库）。");
  if (copyToClipboard(finalToken)) console.log("（已复制到剪贴板）");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
