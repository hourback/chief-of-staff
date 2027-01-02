# What's in the app

One page listing every feature of Chief of Staff: where it lives, what it does, and its status.
Updated with every PR. Decisions live in GitHub issues marked "Decision record".

**Status key:** ✅ live · 🧪 in a preview PR, not merged yet · 🗓 planned

Live at https://www.alijnabavi.info/chief-of-staff/ (install it on your phone from there).

## Tabs (bottom bar, left to right)

### ☀ Today ✅ (🧪 now the start page)
- 🧪 **Start page**: the app always opens here. A greeting with the date, then a **quote** that stays the same all day.
  🧪 *Journal about this* starts a journal entry with the quote; *Another* shows the next one, *Hide this one* retires a built-in quote, *My quotes* lets you add your own
  (and show only yours). About 26 built-in quotes from historical figures, chosen for accurate wording.
- 🧪 **Morning readings** (top of the start page): always start with **Who I am**, your own description of the
  person you are, in the present tense, written as **blocks** (one thought each, like cards): add, tap to edit,
  delete, drag ⠿ or ↑ ↓ to set the reading order. First visit: a short guide and no blocks (the app never writes
  them for you). Then "I've read it ✓" marks it read today and offers more readings (each reminder category, or all).
  The card shows "done today" afterwards. Decision record #28.
- 🧪 **Plans** (in Readings, plus 🧭 in Jump in): one short free-form page per hard situation, quick to open when you're in it or
  about to walk into it. Add, read, edit, delete; search appears once you have more than 5. Decision record #24.
- 🧪 **Jump in**: one-tap buttons to log a behavior, log an event (with today's count), read reminders,
  your top project, People (open agenda items) and the Life map.
- **Today's list** shows tasks and projects that are **on today's list** (☀) or **due today or earlier**.
- 🧪 **Where am I?** chips on Today's list (Anywhere / Home / Town / Calls / Computer / Errands, your own too) show only
  what you can do there. A task with no context counts as doable anywhere. *Edit contexts* (under the list) adds or removes them.
- Every item shows **why** it matters: the sphere › area › goal › project it lives in.
- Tick ✓ to mark done (done items stay visible for the day, crossed out). Tap a name to open its editor.
- 🗓 Planned: opinionated suggestions ("do this next"), the pinned reminder card, the daily plan.

### ✔ Behaviors 🧪 (rebuilt natively, preview)
- Your Tally Ledger, now **part of Chief of Staff** (no more frame): same look, one set of tabs. Same saved data,
  same cloud backup; the old Tally Ledger app keeps working side by side until we retire it.
- A switch at the top: **Log** (Build/Avoid, Yes/No and Count behaviors, points per behavior, ⭐ day points,
  ‹ › to log past days), **Insights** (points per day, points by week, rates, streaks, one behavior up close),
  **Manage** (🎯 Focus, rename, points, archive). Backups are in ⚙ Data, for the whole app.
- 🎯 **Focus behavior** 🧪 (data v5): the **one** behavior you're building right now. There's always one: with none, the start
  page and the Log ask you to pick one. It counts **×3** its points (adjustable on the focus card; a change counts from that
  day); every other behavior counts as usual. It can carry *why*, a goal ("done on 10 of the last 14 days": a missed day never
  resets; or "keep it going N days"), the days it applies and a first day (back-date it, then fill in past days on the Log).
  Progress shows on the Log and on a **🎯 Focus behavior** card at the top of the start page with one *Done* tap.
  **🔑 Keystones**: mark the few behaviors with an outsized effect; they come first when picking. Ending a focus before its goal
  asks *why* first. **💡 Ideas waiting their turn**: park new habit ideas instead of switching. Old focuses (sets of behaviors
  where only they counted) keep that rule for their days. A "what's the difference?" note on the focus card and the glossary
  explain behavior vs focus behavior vs keystone.
- 📅 **Day types** 🧪 (optional, behaviors data v6): name your kinds of days (e.g. *Work day* Mon–Fri, *Day off* Sat–Sun) in
  Manage; rename, add or retire them when life changes (history kept). Behaviors and focus behaviors can belong to day types;
  **one focus behavior per day type**, so each day still shows just one. Change one date's type with one tap (Log or start
  page). **Not today**: mark any behavior as not applying on a date. Days a behavior doesn't apply never count as missed
  (rates, streaks, goals).
- 🗓 Next: the old Tally Ledger address opens Chief of Staff instead (issue #13, step 4).

### 📝 Events 🧪 (preview)
- A record of what happened, with the time and optional tags, a **number** (amount, mg, how many) and a note. **No points, no judgment.**
- Log now or earlier; tap a tag to add it.
- **Log again**: every kind of event you've logged, sorted by Recent or A–Z. One tap logs it now (type a number first if you like); ✏️ renames it everywhere.
- Search, filter by tag, tap an event to edit or delete it. Last 30 days shown, "Show older" for more.
- **Import from Quick Event Logger**: choose its CSV exports, check the preview, then import. Running it twice adds nothing twice.

### ＋ Task (button at the top, on every screen) 🧪
- Add a task in seconds: the next step, **Belongs to** (pick lists are grouped by kind with icons and show just names),
  where you can do it (contexts), ☀ on today's list (on by default), optional due date.
- **Add another** keeps the form open with the same place and contexts, for typing several in a row.

### ▶ Work session 🧪 (from any open task's editor)
- Pick 10, 15 or 25 minutes and a big countdown shows with the task's name. A **parking lot** catches stray thoughts.
- **I want to stop** first asks what's pulling you away (tired, bored, anxious, hungry, distracted, something else);
  then *Keep going 2 more minutes* or *Stop now*. Understanding, not a rule. Decision record #35.
- At the end: minutes worked, parked thoughts (save them to the journal), *Task done*, *Another round*.
  Every session goes into your history. A reload mid-session picks up where you were.

### 🗂 Projects ✅
- Every open project in one list; **the order is the priority** (#1 gets attention first).
- ⤒ move to top · ↑ / ↓ nudge · ✓ done (Done list, reopen) · tap a name to file it in the Life map.
- 🧪 A switch at the top: **Projects | Goals | Tasks**. Tasks: every open task in one list, highest impact first, then due
  date; search, Where am I? filter, ＋ Task, done ones folded.
- 🧪 (Goals) Goals: add a goal and say what it belongs to, see how many projects
  and tasks serve it, and **+ Project** starts a project under it.
- 🧪 Every editor shows **Belongs to** as a list of places (full path, e.g. Home › Move); pick lists show names grouped by kind, and tasks get context chips there too.

### 👥 People ✅
- People you meet regularly, each with an **agenda**:
  **Next meeting** items (bring up once) and **Standing** items (every meeting).
- Resolve an item with a date and notes on how it was settled; Resolved list with reopen.

### 📖 Readings 🧪 (replaces the Reminders button in the bottom bar)
- One doorway to everything you read: **Who I am** first (read it, or write it), then **Reminders** (each
  category, all, and "Add or change reminders"), then **Plans** (your 5 latest, and all plans). Decision record #28.
- The bar shows Readings as selected while you're in Reminders or Plans.

### 💡 Reminders ✅ (🧪 now reached from Readings)
- **List** (managing): full text of every reminder, ⤒ top, ⭐ always show, 📦 archive, tap to edit text or category.
- **Reading mode**: one reminder at a time in big text, **Next →**. Order: ⭐ first, then up to 3 you haven't
  seen in 14+ days (rotation), then the rest by rank. On each card: ⭐, ↑/↓ importance, 💤 snooze, 📦 done with it,
  ✏️ edit, 💬 timestamped note. Optional 5- or 10-minute limit.
- 🧪 **Categories** (your own): chips at the top show one category at a time, and reading reads that one.
  Add, rename, 📌 pin or delete them in the Categories box (deleting keeps the reminders).
- 🧪 **Quick button**: the pinned category floats as a big button on every screen, above the tab bar.
  It starts as "🚀 Get me going" (your old getting-going reminders). A checkbox hides it. See issue #15.
- 🗓 One-time bulk import of your existing reminders (Todoist, Docs, Trello), done by Sophie, not a user feature.

### 📝 Daily review 🧪 (start page: "Plan my day", then a "My day" card)
- One page per day, done in **one sitting**, then used all day (no evening check-in). Data v12 (`reviews`, safety copy first). Decision record #42.
- 🔙 **Looking back at yesterday**: what went well, what could have gone better, what I'll do differently (short bulleted lists,
  data v14; older text became one bullet per line), yesterday's win (one line).
  🙏 **Grateful** (a list). Then **today**:
- 😮‍💨 **On my mind**: write what's weighing on you, tick it when it eases. Yesterday's un-eased worries are offered again.
- 🎯 **High impact today**: up to 3 things (type one or pick one of your tasks; ticking a picked task marks it done).
- 🪜 **Script**: the very next small physical steps, in order. A big *Next step* with "✓ Done, what's next?" (also on the
  start page). Reorder steps; reuse yesterday's script in one tap.
- 🧱 **Challenges** (what might get in the way today) and how you'll meet them, just before the script.
  Everything saves as you type. Past days: arrows or the Past reviews list.
- 🌅 **Get tomorrow started** (optional, same sitting): opens tomorrow's page early to jot down what you want to get done
  and the first script steps. In the morning it's already waiting; skip it and nothing breaks.

### 🔁 Routines 🧪 (from Jump in; data v13, issue #39)
- A routine is a short, ordered list of steps you *do* (ideal morning, evening, daily rounds). Add, rename, reorder, delete.
- On the daily review's Script, one tap adds a routine's steps to the **end** of the day's script (never replaces it), with
  **Undo** right after. "＋ Today" in the list does the same. Not a commitment and never scored; logged as "routine-added".
- Starting points (generic): Morning, Evening, Daily rounds. One tap makes your own copy to change.

### 📓 Journal 🧪 (from Jump in)
- Write what's on your mind; entries are dated and timed, newest first, grouped by day.
- Tap Edit to change or delete one. Search appears once you have more than 3.

### 📚 Library 🧪 (from Jump in)
- **Library**: hand-picked resources the app recommends (podcasts, channels, websites), each with a line on why.
- **My library**: add your own links with a name and a note; edit or delete them. Links open in a new tab.

### 🌳 Life map ✅ (first draft: test and tweak)
- Your life as a tree: **Sphere of life › Area › Goal › Project › Task**. Starter spheres suggested when empty.
- \+ adds an item inside another. Tap an item to edit: name, kind, where it lives, due date, ☀ today, status, notes.
- **Links** between any two items: *serves*, *is also part of*, *is blocked by*, *is waiting on*.
- 🧪 A **task can belong to several projects**, all equal: its editor lists them under *Belongs to* (✕ removes one,
  *＋ Also add to…* adds another). The Life map shows it under each, and Today names them all. Decision record #21.
- 🧪 **Impact**: a task that moves 2 or more projects forward shows ⚡ *N projects* on Today's list and in the map.
- 🧪 **＋ New …** at the end of every pick list (project, goal, area, sphere, reminder category, context): a small box
  opens right there; *Create* makes it and picks it, so you never leave the screen you're on.
- 🧪 Linking a **not filed** item to a place it could live (e.g. a task *is also part of* a project) files it there.
  Items under *Not filed yet* that already have such a link get a one-tap **File under …** button.
- Deleting an item moves what was inside it up one level; nothing is lost.

## ⚙ Data (button at the top right) ✅ (🧪 one backup for everything)
- Counts of everything, **Export backup (everything)**: one file with the whole app, Behaviors included.
- 🧪 **Cloud backup** for the whole app (same sign-in as Tally Ledger's): back up now, restore latest, automatic hourly.
- 🧪 **Sync between devices** (step 1, decision record #48): every signed-in device sends the whole app a few seconds after a change,
  and checks for a newer copy when opened or brought back into view (and every minute while open). With no unsent changes of its own,
  it takes the newer copy by itself (safety copy first); if both devices changed, it asks which copy to keep. Step 2 (merge item by item) comes later.
- **Import** (merges, never deletes; also takes old Tally Ledger backups and CSVs), **Erase everything** (with confirm).
- Behaviors as CSV, for spreadsheets.
- 🧪 **Storage used**: how much of the phone's ~5 MB for this website the app uses, safety copies included.

## 📥 Inbox 🧪 (on the start page when something is waiting)
- A helper you trust (for example an AI assistant) can **suggest** a project with tasks, or a task, through the cloud.
- You see each suggestion in plain words, choose where it goes (its suggestion, not filed, or any sphere/area/goal/
  project), then **Apply** or **Skip**. Safety copy first; never deletes; never applied twice.
- 🧪 A suggestion can also be a **person for People with things to bring up** (added to them if they're already there).
- 🧪 A **red dot on ⚙ Data** shows on every screen while suggestions wait; the Data page shows the inbox card too.
- Needs cloud backup sign-in. Format: `INBOX.md`. For AI helpers: `AI-STARTER.md`.

## ⓘ About (button at the top right) 🧪
- What the app is, its founding line ("It guides you, but you always hold the keys."), version and data format.
- Privacy in one line, **Report a bug / Suggest a feature** (GitHub issues), who made it, and links to the docs.

## Safety nets ✅
- Works **offline**; everything is saved on your phone.
- Before any upgrade changes the saved data, an untouched **safety copy** is kept on the phone.
- An older cached copy of the app can never overwrite newer data.
- 🧪 **History**: the app quietly keeps a dated record of key actions (task done/reopened, Who I am read,
  plan opened) for later looks back. Nothing is shown yet; it is in your backups. Decision record #33.

## Ideas captured for later 🗓
- **Daily plan** with separate *Tasks* and *Script* (exact physical next steps).
- Glossary questions still open: see `GLOSSARY.md`.
- How the apps are built: `ARCHITECTURE.md` in hourback/tally-ledger.
