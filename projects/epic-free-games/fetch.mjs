#!/usr/bin/env node
/**
 * 抓取 Epic Games Store 每周免费游戏，输出 data/free-games.json
 * 用法：node fetch.mjs [--out data/free-games.json]
 * 无第三方依赖，Node 18+ 直接运行。
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";

const outIdx = process.argv.indexOf("--out");
const OUT = resolve(process.cwd(), outIdx > -1 ? process.argv[outIdx + 1] : "data/free-games.json");

const ENDPOINT = "https://store-site-backend-static.ak.epicgames.com/freeGamesPromotions";
const REGIONS = [
  { key: "cn", label: "国区", country: "CN", locale: "zh-CN" },
  { key: "us", label: "美区", country: "US", locale: "en-US" },
];
const HISTORY_LIMIT = 80;

const now = Date.now();

function flattenWindows(groups) {
  const out = [];
  for (const g of groups ?? []) {
    for (const w of g?.promotionalOffers ?? []) {
      if (w?.startDate && w?.endDate) out.push(w);
    }
  }
  return out;
}

function pickImage(it) {
  const imgs = it.keyImages ?? [];
  const order = ["OfferImageWide", "DieselStoreFrontWide", "Thumbnail", "OfferImageTall"];
  for (const t of order) {
    const hit = imgs.find((i) => i.type === t && i.url);
    if (hit) return hit.url;
  }
  return imgs.find((i) => i.url)?.url ?? "";
}

function pickSlug(it) {
  const candidates = [
    it.catalogNs?.mappings?.[0]?.pageSlug,
    it.offerMappings?.[0]?.pageSlug,
    typeof it.productSlug === "string" && it.productSlug.includes("/")
      ? it.productSlug.split("/").filter(Boolean).pop()
      : null,
    typeof it.productSlug === "string" ? it.productSlug : null,
  ];
  for (const c of candidates) {
    if (!c || typeof c !== "string") continue;
    const s = c.trim().replace(/^\/+|\/+$/g, "");
    if (!s || s === "[]" || s.startsWith("[") || /^[0-9a-f]{20,}$/i.test(s)) continue;
    return s;
  }
  return null;
}

function isGameLike(it) {
  const cats = (it.categories ?? []).map((c) => String(c.path ?? ""));
  if (cats.some((c) => /addons|digitalextras|virtualcurrency|soundtrack|mods/i.test(c))) return false;
  return cats.some((c) => c === "games" || c.startsWith("games/") || c === "applications" || c.startsWith("applications/"));
}

function normalize(it, region, windowInfo, kind) {
  const price = it.price?.totalPrice ?? {};
  const slug = pickSlug(it);
  return {
    id: it.id ?? null,
    title: (it.title ?? "").trim(),
    description: (it.description ?? "").trim(),
    image: pickImage(it),
    storeUrl: slug
      ? `https://store.epicgames.com/${region.locale}/p/${slug}`
      : `https://store.epicgames.com/${region.locale}/free-games`,
    startAt: windowInfo.startDate,
    endAt: windowInfo.endDate,
    kind,
    region: region.key,
    originalPrice: price.originalPrice ?? null,
    discountPrice: price.discountPrice ?? null,
    currency: price.currencyCode ?? null,
    slug,
  };
}

async function fetchRegion(region) {
  const url = `${ENDPOINT}?locale=${region.locale}&country=${region.country}&allowCountries=${region.country}`;
  const res = await fetch(url, {
    headers: {
      accept: "application/json",
      "accept-language": region.locale,
      "user-agent": "Mozilla/5.0 (compatible; epic-free-games/1.0)",
    },
  });
  if (!res.ok) throw new Error(`${region.country} HTTP ${res.status}`);
  const json = await res.json();
  const elements = json?.data?.Catalog?.searchStore?.elements ?? [];

  const current = [];
  const upcoming = [];

  for (const it of elements) {
    if (!isGameLike(it)) continue;

    // 这个接口只返回促销位，是否在送主要看促销窗口；价格仅作交叉校验。
    const total = it.price?.totalPrice ?? {};
    if (total.discountPrice !== 0 && total.discountPrice != null) continue;

    const live = flattenWindows(it.promotions?.promotionalOffers);
    const soon = flattenWindows(it.promotions?.upcomingPromotionalOffers);

    const activeNow = live.find((w) => Date.parse(w.startDate) <= now && now < Date.parse(w.endDate));
    if (activeNow) {
      current.push(normalize(it, region, activeNow, "current"));
      continue;
    }

    const next = soon
      .filter((w) => Date.parse(w.endDate) > now)
      .sort((a, b) => Date.parse(a.startDate) - Date.parse(b.startDate))[0];
    if (next) upcoming.push(normalize(it, region, next, "upcoming"));
  }

  return {
    key: region.key,
    label: region.label,
    country: region.country,
    ok: true,
    current: current.sort((a, b) => Date.parse(a.endAt) - Date.parse(b.endAt)),
    upcoming: upcoming.sort((a, b) => Date.parse(a.startAt) - Date.parse(b.startAt)),
  };
}

function loadPrevHistory() {
  try {
    const prev = JSON.parse(readFileSync(OUT, "utf8"));
    return Array.isArray(prev?.history) ? prev.history : [];
  } catch {
    return [];
  }
}

function mergeHistory(prev, regions) {
  const map = new Map();
  const put = (item) => {
    if (!item.title) return;
    map.set(`${item.id ?? item.title}|${item.startAt}|${item.region}`, { ...item });
  };
  for (const h of prev) put(h);
  for (const r of regions) {
    for (const item of [...r.current, ...r.upcoming]) put({ ...item, kind: "history" });
  }
  return [...map.values()]
    .sort((a, b) => Date.parse(b.startAt) - Date.parse(a.startAt))
    .slice(0, HISTORY_LIMIT)
    .map(({ description, ...rest }) => rest);
}

const results = [];
for (const region of REGIONS) {
  try {
    const data = await fetchRegion(region);
    results.push(data);
    console.log(`[ok] ${region.label}: 本周 ${data.current.length} 款 / 预告 ${data.upcoming.length} 款`);
  } catch (err) {
    results.push({ key: region.key, label: region.label, country: region.country, ok: false, error: String(err.message ?? err), current: [], upcoming: [] });
    console.error(`[fail] ${region.label}: ${err.message ?? err}`);
  }
}

const payload = {
  site: "epic-free-games",
  generatedAt: new Date().toISOString(),
  source: ENDPOINT,
  note: "数据来自 Epic 商店公开接口，刷新点为每周四 16:00 UTC，大促期间可能每日轮换。以商店页面为准。",
  regions: results,
  history: mergeHistory(loadPrevHistory(), results.filter((r) => r.ok)),
};

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, `${JSON.stringify(payload, null, 2)}\n`, "utf8");
console.log(`[write] ${OUT}`);
