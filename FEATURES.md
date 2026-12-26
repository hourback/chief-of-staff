# What's in the app

One page listing every feature of Chief of Staff: where it lives, what it does, and its status.
Updated with every PR. Decisions live in GitHub issues marked "Decision record".

**Status key:** ✅ live · 🧪 in a preview PR, not merged yet · 🗓 planned

Live at https://www.alijnabavi.info/chief-of-staff/ (install it on your phone from there).

## Tabs (bottom bar, left to right)

### ☀ Today ✅
- Shows tasks and projects that are **on today's list** (☀) or **due today or earlier**.
- Every item shows **why** it matters: the sphere › area › goal › project it lives in.
- Tick ✓ to mark done (done items stay visible for the day, crossed out). Tap a name to open its editor.
- 🗓 Planned: opinionated suggestions ("do this next"), the pinned reminder card, the daily plan.

### ✔ Behaviors ✅ (moving in)
- Your Tally Ledger, shown **inside** Chief of Staff in a frame. Same data, same cloud backup.
- Inside it: Log (Build/Avoid, Yes/No and Count behaviors, points per behavior, ⭐ day points), Insights
  (points per day, points by week, rates, streaks), Data (points per behavior, 🎯 Focus, export/import, cloud backup).
- 🎯 **Focus**: pick a few behaviors; until you end it, only they count toward points and averages.
- 🗓 Next: rebuilt natively, so it's part of Chief of Staff itself (one look, one set of tabs). See issue #13.

### 🗂 Projects ✅
- Every open project in one list; **the order is the priority** (#1 gets attention first).
- ⤒ move to top · ↑ / ↓ nudge · ✓ done (Done list, reopen) · tap a name to file it in the Life map.

### 👥 People ✅
- People you meet regularly, each with an **agenda**:
  **Next meeting** items (bring up once) and **Standing** items (every meeting).
- Resolve an item with a date and notes on how it was settled; Resolved list with reopen.

### 💡 Reminders ✅
- **List** (managing): full text of every reminder, ⤒ top, ⭐ always show, 📦 archive, tap to edit text or category.
- **Reading mode**: one reminder at a time in big text, **Next →**. Order: ⭐ first, then up to 3 you haven't
  seen in 14+ days (rotation), then the rest by rank. On each card: ⭐, ↑/↓ importance, 💤 snooze, 📦 done with it,
  ✏️ edit, 💬 timestamped note. Optional 5- or 10-minute limit.
- 🧪 **Categories** (your own): chips at the top show one category at a time, and reading reads that one.
  Add, rename, 📌 pin or delete them in the Categories box (deleting keeps the reminders).
- 🧪 **Quick button**: the pinned category floats as a big button on every screen, above the tab bar.
  It starts as "🚀 Get me going" (your old getting-going reminders). A checkbox hides it. See issue #15.
- 🗓 One-time bulk import of your existing reminders (Todoist, Docs, Trello), done by Sophie, not a user feature.

### 🌳 Life map ✅ (first draft: test and tweak)
- Your life as a tree: **Sphere of life › Area › Goal › Project › Task**. Starter spheres suggested when empty.
- \+ adds an item inside another. Tap an item to edit: name, kind, where it lives, due date, ☀ today, status, notes.
- **Links** between any two items: *serves*, *is also part of*, *is blocked by*, *is waiting on*.
- Deleting an item moves what was inside it up one level; nothing is lost.

## ⚙ Data (button at the top right) ✅
- Counts of everything, **Export JSON backup**, **Import** (merges, never deletes), Erase everything (with confirm).
- 🗓 Cloud backup for Chief of Staff (Tally Ledger's cloud backup already covers Behaviors).

## Safety nets ✅
- Works **offline**; everything is saved on your phone.
- Before any upgrade changes the saved data, an untouched **safety copy** is kept on the phone.
- An older cached copy of the app can never overwrite newer data.

## Ideas captured for later 🗓
- **Daily plan** with separate *Tasks* and *Script* (exact physical next steps).
- Glossary questions still open: see `GLOSSARY.md`.
- How the apps are built: `ARCHITECTURE.md` in hourback/tally-ledger.
