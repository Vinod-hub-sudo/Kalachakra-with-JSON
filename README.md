# PanchTattva Tirumala Live Update Package

This package updates your PanchTattva repository (`Vinod-hub-sudo/Kalachakra-with-JSON`) with:

1. `scripts/fetch-tirumala-live.mjs`: Uses `https://tirumalainfo.com/tirumala-live-status.php` as the primary live status source, with `https://news.tirumala.org/category/darshan/` and `https://api.open-meteo.com` as secondary/fallback sources, normalizes keys to camelCase, writes `data/tirumala-live.json`, and syncs `/config/tirumalaLive` in Firebase Realtime Database (`panchtattva1510`).
2. `js/app.js` (patch snippet): Fixes **Refresh** and **Override** button handling via delegated click events, cache-busted fetches, Firebase RTDB + `data/tirumala-live.json` merging, and live UI updates.
3. `.github/workflows/tirumala-live.yml`: Runs on schedule (`*/15 * * * *`), manual trigger (`workflow_dispatch`), or `repository_dispatch`, using Node 22 and conditional commits.
4. `data/tirumala-live.json`: Normalized seed snapshot.

## How to Apply
1. Copy `scripts/fetch-tirumala-live.mjs`, `data/tirumala-live.json`, and `.github/workflows/tirumala-live.yml` into your repository.
2. Add the `js/app.js` patch snippet to your `js/app.js` file (replacing old conflicting Tirumala refresh/override listeners).
3. Commit to `main`, trigger **Sync Tirumala Live Stats** under **Actions**, and clear your browser/PWA cache so the new JS runs.
