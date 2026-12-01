# HANDOFF: Tally Ledger

Read this first if you are an AI assistant (or a person) picking up this repo cold.
Keep it current: every PR that changes behavior, data shape, or plans updates this file.

## What the app is
A tiny offline-first habit tally. The owner adds "behaviors" (positive or negative) and
taps to log each time one happens. The point is to make small wins visible. One user today;
it should stay easy to make multi-user/public later.

## Stack
- Static PWA: `index.html` (all HTML, CSS, JS inline), `sw.js` (cache-first service worker),
  `manifest.webmanifest`, icons. No build step, no framework, no npm.
- Hosted on GitHub Pages: https://www.alijnabavi.info/tally-ledger/ (served from `main`).
  The custom domain belongs to the owner's user-site repo; do not touch DNS or that repo.
- Optional cloud backup: Supabase (project ref `kdgxfsgadgygvlhzvfvm`), table `public.backups`,
  email + password auth via REST. The publishable key in `index.html` is public by design;
  row-level security limits each user to their own rows; a trigger keeps the newest 60 backups.

## Run and deploy
- Local: `python3 -m http.server 8000`, open http://localhost:8000/
- Deploy: merge to `main`; Pages publishes in about a minute.
- **Bump `CACHE` in `sw.js`** (currently `tally-v3`) whenever a cached file changes,
  or installed phones keep the old version.
- No CI. Test by hand or with Playwright (mock `**/*.supabase.co/**`).

## Data (handle with care: the owner's phone holds real data)
- localStorage key `tally-ledger-v1`:
  `{v:1, example, behaviors:[{id,name,polarity,created,archived}], entries:[{id,b,d,t}]}`
  (`b` = behavior id, `d` = date, `t` = time). `example:true` marks sample data.
- Any change to this shape: bump `v`, add a stepwise migration that runs on load and on
  restored backups, save a safety copy first, and never overwrite data from a newer version.
- Cloud backups are append-only snapshots; restore merges (adds, never deletes).

## Current state (2026-11-30)
- Live and in daily use on one phone. Cloud backup working (manual + hourly auto).
- Restore on a fresh device replaces sample data; empty devices never auto-back-up.

## Next 3 steps
1. Data safety hardening: keep a rescue copy if stored JSON fails to parse; when signed in
   and storage is empty, offer Restore instead of loading sample data.
2. About page showing app version and contact info.
3. Count behaviors (tap many times a day) and a weighted daily success score for
   "keystone" behaviors; weight changes affect future days only. Open question: how to score
   a day that is not logged yet vs. a real "didn't do it".

## Rules for whoever works here
- Never commit secrets (Supabase `service_role` key, passwords). The repo is public:
  no personal, health, or benefits info either.
- Preserve user data through every change. Prefer small PRs.
- The owner merges, or asks for a merge explicitly.
- Update this file in the same PR.
