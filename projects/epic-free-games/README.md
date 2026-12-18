# Epic 本周免费

Epic Games Store 每周免费游戏的静态页面：本周可领、下周预告、领取倒计时、往期记录。

- 页面：`projects/epic-free-games/index.html`
- 数据：`projects/epic-free-games/data/free-games.json`（由 GitHub Actions 生成并提交）
- 抓取脚本：`projects/epic-free-games/fetch.mjs`（零依赖，Node 18+）
- 定时任务：`.github/workflows/epic-free-games.yml`，每天 16:10 UTC 运行，内容有变化才提交

本地跑一次：

```bash
node projects/epic-free-games/fetch.mjs --out projects/epic-free-games/data/free-games.json
```

数据来源（Epic 商店非公开内部接口，无 SLA）：

```
https://store-site-backend-static.ak.epicgames.com/freeGamesPromotions?locale=zh-CN&country=CN&allowCountries=CN
```

说明：

- 刷新点是每周四 16:00 UTC（北京时间周五 00:00），大促期间可能每日轮换，所以脚本读的是每款游戏的 `startDate` / `endDate`，不假设周期。
- 脚本会同时抓国区和美区，页面可切换。
- 接口失败时保留上一次的数据文件，不覆盖成空。
- 领取链接回退顺序：`catalogNs.mappings[].pageSlug` → `offerMappings[].pageSlug` → `productSlug` → 商店免费游戏列表页。
