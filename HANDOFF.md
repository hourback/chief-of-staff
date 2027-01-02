# HANDOFF: Chief of Staff

Read this first if you are an AI assistant (or a person) picking up this repo cold.
Feature list for humans: `FEATURES.md` (update it in every PR). Keep it current: every PR that changes behavior, data shape, or plans updates this file.

## What the app is
A personal "chief of staff": an opinionated, offline-first app that guides an overwhelmed person
through daily structure and shows progress, instead of being a database they have to feed.
One user today; designed so it could go multi-user/public later. Future modules: behaviors and
points (today a separate app, `hourback/tally-ledger`), event and life-context log, reminders,
affirmations, Beck Diet Solution tools.

## Stack
- Static PWA: `index.html` (HTML, CSS, JS inline), `behaviors.js` (the Behaviors module), `sw.js` (cache-first), `manifest.webmanifest`,
  icons. No build step, no framework, no npm. Same conventions as `hourback/tally-ledger`.
- History: `main` began as a README for "Eve" (June 2026). The `cursor/*` branches hold early Flutter
  scaffolds (Eve dashboard, "Aether" AI-memory app). History only; not the current stack. Don't delete.
- Published with GitHub Pages at https://www.alijnabavi.info/chief-of-staff/ (same origin as Tally Ledger).

## Run and deploy
- Local: `python3 -m http.server 8000`, open http://localhost:8000/
- **Bump `CACHE` in `sw.js`** (currently `cos-v12`) whenever a cached file changes.
- No CI. Test by hand or with Playwright (phone viewport; accept the `prompt()` dialogs used for "add").

## Data (the owner's data is real once in use: preserve it)
- localStorage key `chief-of-staff-v1`:
  `{v:3, nodes:[{id,kind,title,notes,status,parent,due,today,created,doneAt?,pri?}], links:[{id,from,to,type}],
   people:[{id,name,role,created}], agenda:[{id,person,text,kind,status,created,resolvedOn?,resolution?}],
   reminders:[{id,text,status,star,sit?,rank?,created,lastSeen?,snoozeUntil?,archivedOn?,notes:[{at,text}]}]}`
  - `kind`: sphere | area | goal | project | task (ranked in that order).
  - `parent` = the one "home" place in the tree; must be a node of a higher rank (spheres have none).
  - `status`: open | done | archived. `today`: on today's list. `due`: YYYY-MM-DD or null.
  - `links.type`: serves | part_of | blocked_by | waiting_on (extra many-to-many links).
  - `pri` (v2): priority order of OPEN projects only, 0 = first, no gaps. `normalizePri()` keeps it
    valid after every change (done/archived projects lose `pri`; a reopened project goes last).
  - `agenda.kind`: next (bring up once) | standing (every meeting). `status`: open | resolved;
    resolving stores `resolvedOn` (YYYY-MM-DD) and optional `resolution` notes. Deleting a person deletes their items.
  - `reminders.rank` (v4): order of ACTIVE reminders, 0 = most important (`normalizeRank()`).
    `readingQueue()`: ⭐ star first, then up to 3 not seen for 14+ days (rotation), then the rest by rank;
    snoozed ones wait until `snoozeUntil`. Reading a card sets `lastSeen`.
  - `categories` (v5): user-made `[{id,name,created}]`; `reminders.cat` = a category id (absent = no category).
    `settings.pin` = the category shown as a floating quick button on every screen; `settings.showPin` hides it.
    v5 migration turned the old built-in `sit:"going"` set into an ordinary category (id `going`), pinned.
- Deleting a node moves its children up to its parent and removes its links; nothing is orphaned.
- Versioning: `DATA_V` + `MIGRATE` in `index.html`. To change the shape, bump `DATA_V` and add a step.
  Old data is copied to `chief-of-staff-v1-before-vN`; data from a newer version is never overwritten;
  unreadable stored JSON is kept as `chief-of-staff-v1-unreadable-<time>`.

## Current state (2026-12-23)
- MVP life map: add spheres (with starter suggestions), add items inside, edit kind/home/due/today/
  status/notes, typed links, breadcrumbs, Today view with "why" lines, JSON export/import, erase.
- Projects tab: open projects in priority order (order = priority), add at the bottom,
  one-tap ⤒ move to top, ↑/↓, ✓ done, Done list with reopen.
- People tab: people you meet regularly, each with an agenda (Next meeting / Standing), resolve with
  date + notes, Resolved list with reopen. Keep real names and health details out of this repo.
- Reminders tab: list for managing (full text, ⤒ top, ⭐ always show, 📦 archive, tap to edit) and
  reading mode (one card, Next, optional 5/10-minute limit; ⭐, ↑/↓ 5 places, 💤 snooze 1d/1w/1m,
  📦 done with it, ✏️ edit, 💬 timestamped notes).
- Behaviors tab (step 3 of issue #13): Tally Ledger rebuilt natively in `behaviors.js` (`window.Behaviors`,
  mounted into `#v-beh`; sub-switch Log / Insights / Manage). Its logic is Tally's, moved over unchanged: same
  localStorage key `tally-ledger-v1` (its own DATA_V 4, MIGRATE, `-before-vN` safety copies), same Supabase cloud
  backup (key `tally-ledger-v1-cloud`). Element ids start with `b-`; its listeners are on `#v-beh` and the main
  handlers ignore events inside `#v-beh` (ids like `wipeYes` exist in both). It re-reads storage when shown and on
  `storage` events, so the old Tally Ledger app can still be used side by side. A new device starts empty
  (no example data) and nothing is written until a change. Data is the "⚙ Data" header button.
- ONE BACKUP for the whole app (owner's decision, Dec 2026): ⚙ Data exports one JSON file = Chief of Staff state
  + Behaviors fields (`behaviors`, `entries`, `focuses`, `version`), imports it (also old Tally backups/CSV), erases
  both, and holds the cloud backup card. The cloud code (Supabase, same account/session key) stays in
  `behaviors.js`; its payload is the same whole-app object, and restore merges both parts. Behaviors' fields keep
  Tally's names so the old Tally app can still read a backup. Caveat until step 4: the old Tally app, if still
  used, uploads Behaviors-only backups.
- Events tab (data v6): `events` = "this happened" records with local time `at` ("YYYY-MM-DDTHH:MM"), tags,
  optional number `n` (amount, mg, how many) and note. No scoring. "Log again" = event types (events grouped by
  name, sort Recent / A–Z) with one-tap log + optional number and rename-all; search, tag filter, edit/delete.
  Import from Quick Event Logger CSV (no header: "Mon D YYYY,h:mm AM,Dow[,count,"note",]"; event name from the
  file name), preview first, de-duplicated by time + name. ~180 bytes per imported event: if events grow past a few
  tens of thousands, move them to IndexedDB.
- Start page (data v7): the app always opens on Today (`tab = "today"` after the saved UI is read). Built-in quotes
  are the `QUOTES` array (stable ids q1…; add new ones at the end, only with well-documented wording/source);
  the user's own are `state.quotes` [{id,text,by?,created}]; `settings.hiddenQuotes` (ids) and
  `settings.myQuotesOnly`. Quote of the day = day number mod pool size, + "Another" offset (not saved).
  "Jump in" card = quick links. ⓘ About page reads the `ABOUT` object (version, maker, links, repo): a copy of the
  app run by someone else edits only that block. No owner-specific code elsewhere.
- Morning readings + plans (data v8): `state.who` {blocks:[{id,text}], updated?, readOn?} is the built-in "Who I am" reading
  (name in `WHO_NAME`; never pre-filled: the words are always the user's). `whoNorm()` turns plain text into
  blocks (one per paragraph). Blocks reorder by drag (pointer events on the ⠿ handle) or ↑ ↓. View `#v-read` is the Readings page (bottom bar, replaces the
  Reminders button): Who I am, reminder categories, plans; `readStep` 1 = reading Who I am. `#v-rem` and `#v-plans`
  open from there and keep Readings highlighted. `state.plans` [{id,title,text,created,updated?}] free-form.
  Import fills `who` only when this device's is empty; plans merge by id.
- Daily use (data v9): `state.contexts` [{id,name}] (starters home/town/calls/computer/errands, user-editable);
  `task.ctx` = context ids (absent = anywhere); Today's "Where am I?" filter is UI-only (`where`, not saved).
  `state.journal` [{id,at:'YYYY-MM-DDTHH:MM',text,updated?}] (`#v-journal`). `state.log` [{at,what,ref?}] via `logIt()`:
  done, reopened, who-read, plan-open (append-only history, principle #33). ＋ Task quick add = `qa` state rendered
  in the sheet (`renderQuickAdd`); `placeSelect()` lists full paths. Projects tab has `projView` projects|goals.
  Import merges contexts/journal by id and log by at+what+ref.
- Belongs to (data v10): a task's places are `parent` + its `part_of` links, shown and treated as equals
  (`belongs()`, `addBelong()`, `removeBelong()`, `treeKids()`); removing the first promotes the next. v10 migration files a
  task that had only a part_of link. Non-task items still have one parent. "＋ New …" in lists: `newOpts()`,
  `openNewBox()`, `createFromNewBox()` (option value `__new:<kind>`; the select gets the new option and a change event).
- Library (data v11): curated picks in the `LIBRARY` constant (app content, edit there); the user's own links in
  `state.library` [{id,title,url,note,created}]. Impact: `impact(n)` = projects/goals a task belongs to; chip at 2+.
- Work session (#35): `ws` state in localStorage `chief-of-staff-v1-ws` {task, phase pick|run|stop|done, mins, began, end,
  parked[], urges[]}; overlay `#ws` (`renderWs`, 1 s tick from `end`). Finished sessions: `state.log` {what:"work", ref, mins,
  planned, urges, parked, stopped}. No data-format change.
- Sync (#48, step 1): Supabase table `public.sync`, ONE row per user {user_id, device, payload (wholeApp), updated_at set by
  trigger}. RLS own row. Code in behaviors.js (`syncNow`, `push`, `takeCopy`): device id + last seen `updated_at` + content
  fingerprint in `tally-ledger-v1-cloud`; pushes are PATCH `updated_at=eq.<seen>` (optimistic lock). Taking a copy saves
  `chief-of-staff-v1-before-sync` first. index.html hooks: `appReplace` (cosReplace), `appEmpty`, `onSync`; `save()` calls
  `Behaviors.changed()`. Conflict card `#syncAsk`. Hourly backups to `public.backups` unchanged.
- Review notes (v14): `well`, `better`, `differently`, `grateful` are lists [{id,text}] (`RV_NOTES`); `rvNorm()` turns old text
  into one item per line (runs in MIGRATE and `fill()`, so imports and synced copies are converted too). `win` stays text.
- Routines (#39): data v13 `state.routines` [{id, name, steps[{id,text}], created, updated}]; `renderRoutines()` (#v-routines,
  tab "routines" via Jump in), `rtAdd(day, id)` appends copies of the steps to `reviews[day].script` (`rtDrop` = Undo),
  `ROUTINE_IDEAS` = generic starting points (app content). Never scored.
- Daily review (#42): data v12 `state.reviews` [{id, day, worries[{id,text,eased}], musts[{id,text,ref,done}] max 3,
  script[{id,text,done}], challenges[{id,text,way}], well/better/differently/grateful/win, created, updated}]. View `#v-review`
  (`renderReview`, `rvDay` null = today), start-page `reviewCard()`. A day's record is created only on first write (`rvGet`).
  Log lines: "review", "worry-eased", "must-done". When merging with sync (#49): add `state.reviews` to `cosEmpty()`.
- Commitment (behaviors data v5): focus {why, goal {hits, of}|{days}, on [weekdays], met, endReason}; `progress(f, t)` counts
  hits over the last `of` applicable days since start (negative = clean day; today only once logged). `state.parked`.
  Behavior `keystone: true` = lasting 🔑 mark (outsized-impact behaviors). Focus behavior: focus `mode: "boost"` holds ONE
  behavior; all behaviors count, it counts `xOn(f, d)` times (`xs` [{from, x}], default `FOCUS_X` = 3) via `mult()` in
  `dayPoints`. Focuses without `mode` are the old rule (only their behaviors count: `counts()`), kept for their days.
  Label `FOCUS_WORD`. Start-page card: `focusNowCard()` in index.html via `Behaviors.focusNow()` ({empty:true} = ask to
  pick one) / `focusTick(id)` / `manage()`.
- Day types (behaviors data v6): `state.dayTypes` [{id,name,days[0-6],archived}], `state.dayOv` {date: typeId}, `state.na`
  {"bId|date": true}. `typeOn(d)`, `bApplies(b,d)`, `fApplies(f,d)`; `focusOn(d)` = the running focus that applies on d.
  Running focuses never overlap (`overlap(types, types)`; missing types = every day). Rates/streaks/goals skip days a
  behavior doesn't apply. API `setDayType(d, id)`.
- Assistant inbox: Supabase table `public.inbox` (RLS: own rows; select/insert/update). Contract in `INBOX.md`,
  agent guide in `AI-STARTER.md`. `behaviors.js` exposes `signedIn`, `inboxPending`, `inboxMark` (same cloud session).
  `index.html`: `loadInbox` (on start + when visible, at most once a minute), start-page card, `#v-inbox` review,
  `applyOp` (safety copy `-before-inbox`), `settings.inboxDone` ids so nothing applies twice.
- ⚙ Data shows "Storage used": the localStorage total for the whole website (chars × 2 bytes) against ~5 MB.
  Attachments (videos/links/PDFs on reminders) are planned; files would move to IndexedDB (see the decision record).
  Next (step 4): point the old Tally URL here, then archive the tally-ledger repo (keep Pages for the redirect).
- Reminder categories (v5, decision record: issue #15): filter chips (All / each category / No category);
  reading reads the chosen chip; Categories box to add, rename, 📌 pin, delete (reminders are kept, uncategorized),
  and a setting to hide the floating button. The pinned category's button (`#fab`) floats above the tab bar.

## Next 3 steps
1. Owner reviews the MVP and names their spheres of life; adjust from real use.
2. Opinionated Today: follow the owner's Daily 3 rules (must-dos first, max 2 keystones, 1 my-must)
   and suggest what to do next.
3. Decide publishing (public repo + Pages) and cloud backup (reuse Tally Ledger's Supabase pattern).

## Rules for whoever works here
- Never commit secrets. No personal, health, legal or benefits info in the repo.
- Preserve user data through every change. Small PRs. The owner merges, or asks for a merge.
- Ask the owner before structural changes (repo layout, history merges, visibility).
- Update this file in the same PR.

- License: all rights reserved (LICENSE, owner decision 2027-01-02). Every code file starts with a copyright line; keep it in new files. The About screen shows `ABOUT.copyright`.
