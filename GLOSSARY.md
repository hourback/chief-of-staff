# Chief of Staff: Glossary

The one place that defines the words this app uses, on screen and in documentation.

**Rules**
- Every word on screen or in docs that names a concept uses exactly the meaning written here.
- One concept, one word. No synonyms on screen.
- New term, or a change to a meaning: update this file first, in the same pull request, with the owner's OK.
- **Status** of each entry: **Agreed** (the owner approved it) or **Proposed** (waiting for the owner).

Version 0.1 · 2026-12-08 · all entries **Proposed** until the owner reviews them.

---

## The whole

| Term | Meaning | Not to be confused with |
|---|---|---|
| **Chief of Staff** | The name of the app. | |
| **App** | The software itself: what you install and tap. Use "app" for anything the software does. | System |
| **System** | The app plus the routines and habits of the person using it (daily review, weekly review, how capture works). The app supports the system; it is not the whole system. | App |
| **Module** | One part of the app with its own purpose and screen, e.g. the life map, behaviors. | Tab (a module may use one or more tabs) |
| **Tab** | A button in the bottom bar that opens a screen: Today, Life map, Data. | |
| **Guide** | What the app does when it makes a suggestion or decision for you. The opinionated part. | |

## Life map module

| Term | Meaning | Not to be confused with |
|---|---|---|
| **Life map** | The tree of everything that matters to you, from spheres down to tasks. | |
| **Item** | Any single thing in the life map, of any kind. (In code: *node*.) | Task |
| **Kind** | What sort of item it is: sphere of life, area, goal, project or task. | |
| **Sphere of life** | A big part of life that is always there and never finished. Examples: Health, Money, Home. The top of the map. | Area |
| **Area** | An ongoing responsibility inside a sphere. It needs steady care and is never "done". Example: Benefits paperwork. | Project, Sphere |
| **Goal** | An outcome you want to reach. It can be achieved, and may have a target date. | Project |
| **Project** | A finishable piece of work with several steps. It moves a goal forward or keeps an area running. | Goal, Area |
| **Task** | One doable step. You can finish it in one sitting. | Item, Project |
| **Lives in** | The one place an item sits in the life map (its *home*). Each item has exactly one. | Link |
| **Not filed yet** | An item that doesn't live anywhere yet. | Archived |
| **Link** | An extra connection between two items, besides where an item lives. | Lives in |
| **Serves** | Link: this item helps reach that goal (or project). | |
| **Is also part of** | Link: this item also belongs to another project or area. | |
| **Is blocked by** | Link: this can't move until that is done. | Is waiting on |
| **Is waiting on** | Link: this is paused until someone or something else responds. | Is blocked by |
| **Why line** | The small text under a task that shows where it lives and what it serves. | |

## Today

| Term | Meaning | Not to be confused with |
|---|---|---|
| **Start page** *(Approved, Dec 26)* | The page the app opens on. Not "dashboard": a dashboard suggests metrics, and statistics are never the point of this page (a few useful ones may appear). | Dashboard |
| **Readings** *(Proposed)* | The bottom-bar page that holds everything you read: Who I am, Reminders, Plans. | |
| **Today** | The tab the app opens on (the start page): greeting, quote, Jump in, and Today's list. | |
| **Today's list** *(Proposed)* | What you chose (or must) do today. | |
| **Quote** *(Proposed)* | A short saying shown on the start page, one per day. Built-in ones, plus **My quotes** you add. | Reminder |
| **Who I am** *(Approved, Dec 26: present tense on purpose, who I am now, not a far-off future self)* | Your own description of the person you are becoming, written in the present tense. Built in; read first every morning. | Reminder |
| **Morning readings** *(Proposed)* | What you read each morning: Who I am first, then any reminders you choose. | |
| **Plan** *(Proposed)* | One short page for a hard situation: what you do, step by step. Reached quickly, not part of the morning. | Project |
| **Context** *(Proposed)* | Where or how you can do a task: Home, Town, Calls, Computer, Errands, or your own. A task with none can be done anywhere. | Category (reminders), Tag (events) |
| **Where am I?** *(Proposed)* | The chips on Today's list that show only what you can do in your current context. | |
| **Journal** *(Proposed)* | Free writing, dated and timed. Not scored, not an event. | Event, Plan |
| **Belongs to** *(Proposed)* | Where an item sits in the life map, shown as a full path once chosen; pick lists show just names, grouped by kind. A task can belong to several projects, all equal. | Link |
| **Impact** *(Proposed)* | How much a task moves your life forward: for now, how many projects it helps at once (⚡). | Priority |
| **Library** *(Proposed)* | Hand-picked outside resources (podcasts, channels, websites). **My library** holds your own links. | Reminders, Plans |
| **Work session** *(Proposed)* | A short, timed stretch with one task. "I want to stop" asks you to name the urge first. | Focus (Behaviors) |
| **History** *(Proposed)* | The app's dated record of what you did, kept for looking back. | Event |
| **Jump in** *(Proposed)* | The start page's quick buttons to the things you most often begin with. | |
| **On today's list (☀)** | You picked this item for today. | Due |
| **Due** | The date a task or project must be done by. On or after that date it shows in Today. | Target date |
| **Target date** | The date you aim to reach a goal. A hope with a plan, not a hard deadline. | Due |

## Status

**Projects** (owner approved, Dec 2026; not on screen yet: see decision record #21):

| Term | Meaning | Not to be confused with |
|---|---|---|
| **Active** | You're working on it now. Shown on the Projects list in priority order; feeds Today and "do this next". | Open |
| **Inactive** | On hold for later. Shown in a quieter list; its tasks **pause** (hidden from Today and suggestions, unchanged, back when the project is Active again). A task with any Active project never pauses. | Dropped |
| **Done** | Finished. Kept for the record (and your wins). | |
| **Dropped** | Decided not to do it. Kept, never deleted. Replaces "Archived" for projects. | Inactive, Deleted |

Ongoing responsibilities that are never done (e.g. Health) are **Areas**, not projects.

**Other items** (tasks, goals, …) for now:

| Term | Meaning |
|---|---|
| **Open** | Not finished yet. |
| **Done** | Finished. |
| **Archived** | Put away: hidden from lists, kept for history. Not deleted. |
| **Deleted** | Removed for good. Items inside it move up one level; nothing inside is lost. |

## Behaviors module (from Tally Ledger)

### Behavior, focus behavior, keystone: what's the difference?

- A **behavior** is anything you do (or avoid) again and again and want to track: *shower before breakfast*, *read 20 minutes*, *no caffeine*. Every behavior you log counts toward your daily points, as it always has.
- Your **focus behavior** is the **one** behavior you're building right now (if you use day types, one per kind of day, so each day still has just one). There's always exactly one: if you don't have one, the app asks you to pick one. It counts **extra** (3 times its points, unless you change that), it sits at the top of the start page with a Done button, and it can have a goal such as "done on 10 of the last 14 days". When it's part of you, you pick the next one.
- A **keystone** (🔑) is a behavior with an **outsized effect** on the rest of your life. It's a lasting label: you mark it yourself, and it stays whether or not you're working on it now. Only a few behaviors are keystones. A keystone makes a good focus behavior, but your focus behavior doesn't have to be one.

**Example day.** Your focus behavior is *Shower first* (1 point, counts ×3). You also do *Read* (+1) and slip once on *Caffeine* (−1). Your day: 3 + 1 − 1 = **+3 points**.


| Term | Meaning | Not to be confused with |
|---|---|---|
| **Behavior** | Something you do (or avoid) repeatedly that you want to track. | Habit, Task |
| **Habit** | A behavior that has become automatic. A behavior becomes a habit; the app tracks behaviors. | Behavior |
| **Build** | A behavior you want to do more of. Doing it earns points. (Older screens say *Positive*.) | |
| **Avoid** | A behavior you want to do less of. Each slip costs points. (Older screens say *Negative*.) | |
| **Slip** | One time an Avoid behavior happened. | |
| **Yes/No** | A behavior you log once a day: did it or didn't. | Count |
| **Count** | A behavior you log as a number per day (e.g. 3 coffees). | Yes/No |
| **Log** | (verb) To record what happened. (noun) The screen where you do it. | |
| **Manage** | *(Proposed)* The Behaviors screen for setting up behaviors, Focus, backup, export and import. Was Tally Ledger's "Data" tab; renamed so it isn't confused with the app's ⚙ Data button. | Data |
| **Entry** | One logged record: a behavior on a day (with its count, if a Count behavior). | |
| **Points** (per behavior) | How many points a behavior earns each time you do it (or costs per slip). Set in Behaviors › Manage. New points count from the day you set them; past days keep their old points. | Weight |
| **Day points** (⭐) | The raw score for one day: points earned minus points lost to slips. Raw points are the main score. | XP, Balance |
| **Weight** | Reserved for a future view: how much a behavior counts *relative to the others*, as a percentage of the whole. Not on any screen yet. | Points |
| **XP** | A running total that only goes up (Build points only). Proposed, not built. | Balance |
| **Balance** | A running total that goes up and down (Build points minus slips). Proposed, not built. | XP |
| **Logged day** | A day with at least one entry. Only logged days count toward averages. | Blank day |
| **Blank day** | A day with no entries. It means "unknown", never "failed". | |
| **Keystone** | A behavior with an outsized effect on the rest of your life, marked 🔑 by you. A lasting label: only a few behaviors are keystones, and the mark stays whether or not you're working on it now. Reaching a goal doesn't remove it. (Replaces the old planned meaning, "skipping it costs points", which was never built.) | Focus behavior |
| **Day type** *(Proposed)* | A kind of day you name yourself (e.g. *Work day*, *Day off*), with its usual weekdays. Behaviors and focus behaviors can belong to day types; on other days they don't count as missed. One date can be changed by hand. Optional. | Context (where a task can be done) |
| **Not today** *(Proposed)* | A tap that marks a behavior as not applying on one date, so it doesn't count as missed. | Slip, Didn't do |
| **Focus behavior** | The one behavior you're building right now; with day types, one per day type, so each day still has just one. There's always one for today (the app asks you to pick one when there's none). It counts extra toward points (×3 by default, adjustable; a change counts from that day), shows at the top of the start page, and can have a goal. Every other behavior counts as usual. (Chosen by the owner, Jan 2 2027, over "current keystone".) | Keystone, Current keystone (retired) |
| **Parked idea** *(Proposed)* | A new habit or strategy saved for later so it can't bump the current focus. | |
| **Didn't do** | An explicit tap saying a behavior was not done. Nothing is ever assumed or filled in for you. (Planned.) | Blank |
| **Streak** | Days in a row you did a Build behavior. | Clean days |
| **Clean days** | Days in a row with no slips of an Avoid behavior. | Streak |
| **Focus** | The stretch of time you're working on your focus behavior, from its first day until you end it. Days keep their scores after it ends. Focuses from before Jan 2027 were a *set* of behaviors where only they counted; those days keep that old rule. ("Focus" chosen by the owner over "sprint", which implies a fixed length.) | Archive |

## Events

| Term | Meaning | Not to be confused with |
|---|---|---|
| **Event** | *(Proposed)* A record that something happened, at a time, with optional tags, number and note. Never scored. | Entry (Behaviors), Task |
| **Number** (on an event) | *(Proposed)* Any amount you want to record with an event: how many, milligrams, minutes. Optional. | Points |
| **Tag** | *(Proposed)* A short label on an event (e.g. #sleep) used to find and filter. | Category (reminders) |

## Data

| Term | Meaning |
|---|---|
| **On this device** | Your data is stored on your phone, not on a server. |
| **Sync** *(Proposed)* | Keeping your devices on the same copy of your data, by themselves. |
| **Daily review** | One page per day, done in one sitting: a short look back at yesterday (went well, could have gone better, do differently, yesterday's win), what I'm grateful for, then today: what's on my mind, high impact today, challenges, script. Used all day. | Daily plan (that was the working name) |
| **Script** *(Proposed)* | The very next small physical steps, in order, on the daily review. | |
| **Routine** *(Proposed)* | A short, ordered list of steps you do again and again (e.g. your ideal morning). One tap adds its steps to a day's script. Not a promise, never scored. | Reading (a reading is read; a routine is done), Plan |
| **High impact** *(Proposed)* | The few things today that lift other things (easing a worry counts). At most 3. | Must-dos |
| **Backup** | A copy of your data you can restore from: a file (export) or the cloud. |
| **Inbox** *(Proposed)* | Suggested changes from a helper you trust, waiting for you to Apply or Skip. | Reminders |
| **About** *(Proposed)* | The ⓘ page: what the app is, privacy, how to report a bug or suggest a feature, docs. |
| **Export / Import** | Save your data to a file / bring a file's data in. Import adds; it never deletes. |

---

## Open questions for the owner
1. **App or system?** Proposed above: *app* = the software; *system* = the app plus your routines. Agree?
2. **Build / Avoid vs. Positive / Negative:** the Tally screens use both. Proposed: Build / Avoid everywhere.
3. **Item vs. node:** proposed "item" on screen, "node" only inside the code.
4. **Area:** does "area" match how you think, or is "responsibility" a better word?
5. **Behavior vs. habit:** OK that the app tracks *behaviors*, and *habit* means one that has become automatic?
6. **⭐ score: XP, balance, or both?** Should the daily ⭐ feed an *XP* total that only goes up, a *balance* that slips can lower, or show both side by side?
