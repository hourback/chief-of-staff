# HANDOFF: Chief of Staff

> This repo is the umbrella app. Its first module is Tally Ledger (below), merged in from
> `hourback/tally-ledger` with full history on 2026-12-08. The live app is still served from the
> tally-ledger repo until this one is published. Next module: the task system
> (nodes: sphere, area, goal, project, task; typed many-to-many links; one "home" link).
> Old Flutter scaffolds live on the `cursor/*` branches; history only, not the current stack.

## Module: Tally Ledger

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
- localStorage key `tally-ledger-v1` (key name stays; the version lives inside):
  `{v:2, example, behaviors:[{id,name,polarity,created,archived,kind?}], entries:[{id,b,d,t,n?}]}`
  (`b` = behavior id, `d` = date, `t` = time). `example:true` marks sample data.
  `kind:"count"` = Count behavior (absent = Yes/No); a count entry holds the day total in `n`
  (absent = 1). One entry per behavior per day.
- Versioning lives in `DATA_V` + `MIGRATE` in `index.html`. Any change to this shape: bump
  `DATA_V`, add a `MIGRATE` step. Old data is copied to `tally-ledger-v1-before-vN` first; data
  from a newer version is never overwritten (app shows "not saving"); imports of newer backups are refused.
- Cloud backups are append-only snapshots; restore merges (adds, never deletes).

## Current state (2026-12-01)
- Live and in daily use on one phone. Cloud backup working (manual + hourly auto).
- Restore on a fresh device replaces sample data; empty devices never auto-back-up.
- Count behaviors (− / + buttons, day totals) shipped with data v2. Behaviors can switch
  Yes/No <-> Count in the Data tab without losing counts.

## Next 3 steps
1. Data safety hardening: keep a rescue copy if stored JSON fails to parse; when signed in
   and storage is empty, offer Restore instead of loading sample data.
2. About page showing app version and contact info.
3. Weighted daily success score (raw points): per behavior "points if done" / "points if not
   done", effective-dated weights (history never changes). Nothing is ever assumed: penalties
   only from an explicit "didn't do"; averages count only days with at least one entry.

## Rules for whoever works here
- Never commit secrets (Supabase `service_role` key, passwords). The repo is public:
  no personal, health, or benefits info either.
- Preserve user data through every change. Prefer small PRs.
- The owner merges, or asks for a merge explicitly.
- Update this file in the same PR.
