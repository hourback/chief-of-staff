# Inbox contract (spec 1)

The **inbox** lets a helper outside the app (an AI assistant, a script, another app) **suggest** changes to
someone's Chief of Staff. The app shows each suggestion in plain words. Nothing changes until the person
chooses where it goes and taps **Apply**. A safety copy is kept before any change, and the inbox never deletes anything.

## Where it lives
The table `public.inbox` in the app's Supabase project, next to the cloud backups. Row-level security means each
signed-in person can only read, add and decide on **their own** rows.

| Column | Meaning |
|---|---|
| `id` | Set by the database. |
| `user_id` | Whose inbox. Defaults to the signed-in user. |
| `created_at` | Set by the database. |
| `source` | Who sent it, shown to the person, e.g. `"assistant"`. |
| `spec` | The version of this contract the entry follows. Currently `1`. |
| `op` | The suggested change (JSON, below). |
| `status` | `pending` → `applied` or `skipped`. Only the app (the person) changes this. |
| `decided_at` | When the person decided. |

The app checks for pending entries when it opens (and when it comes back to the screen), only while the person is
online and signed in to cloud backup.

## Operations (`op`)

Every operation has a `type` and a `title`. Optional on all: `notes` (text), `message` (one line to the person,
shown on the card: why you suggest this), `due` (`"YYYY-MM-DD"`), `under` (a suggested place, below).

### `add_project`
```json
{ "type": "add_project", "title": "Plan the garden", "notes": "Why it matters…", "message": "From our chat today",
  "under": { "new": { "kind": "sphere", "title": "Home" } },
  "tasks": [ { "title": "Measure the yard" }, { "title": "Buy seeds", "due": "2027-03-01", "notes": "…" } ] }
```
Adds a project and its tasks (each task: `title`, optional `notes` and `due`).

### `add_task`
```json
{ "type": "add_task", "title": "Call the landlord", "due": "2027-01-05", "under": { "id": "<an existing project id>" } }
```

### `add_person` (added Dec 29, still spec 1)
```json
{ "type": "add_person", "title": "Dr. Sample", "role": "Family doctor", "message": "For your next visit",
  "agenda": [ { "text": "Ask about a refill" }, { "text": "How is sleep going?", "kind": "standing" } ] }
```
Adds a person to **People** with things to bring up (`kind`: `next` = once, the default; `standing` = every time).
If someone with the same name (any capitals) is already in People, the items go to them instead, skipping any
identical open item. No `under`: people don't live in the life map. Older apps show it as "can't use this one".

### `under`: a suggested place
- `{ "id": "<node id>" }`: an existing sphere, area, goal or project (ids come from the person's latest backup, below).
- `{ "new": { "kind": "sphere" | "area" | "goal", "title": "…", "under": { "id": "…" } } }`: make a new place first.
  If one with the same kind, name and parent already exists, the app uses it instead of making a twin.
- Leave it out to suggest "Not filed yet".

The person can always pick another place (or none) before applying. Suggest; don't decide.

## Rules the app enforces
- Unknown `type`, a `spec` higher than the app knows, a missing `title`, or a bad date: shown as "can't use this one",
  with only **Skip**.
- Each entry is applied at most once on a device, even if the cloud can't be told right away.
- Applied items carry `src: "inbox"`.

## Changing this contract
Add operations or fields only in a way older entries still work. A change that older apps can't understand bumps
`spec`. Update this file, `AI-STARTER.md`, and the checks in `index.html` (`INBOX_SPEC`, `OP_KINDS`, `opProblem`) together.
