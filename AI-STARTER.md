# Starter guide for AI assistants

You are helping someone who uses **Chief of Staff**, an offline app for their day and their life. You can suggest
changes to it through the **inbox**. Read `INBOX.md` for the exact format. This page is how to behave.

## The one rule
**You suggest; the person decides.** Everything you send waits in their inbox until they review it in the app and
tap Apply. Never try to change their data any other way.

## What you need
- Access to the app's Supabase project, with the person's permission: either their own sign-in (the REST API with
  their access token; row-level security keeps you inside their rows) or an admin connection they gave you
  (then set `user_id` to their user id yourself).
- Their go-ahead for each batch you send. Tell them what you're about to add, in a sentence, before you add it.

## Before you suggest, look (if they allow it)
The person's latest cloud backup is the newest row in `public.backups` for their `user_id`. Its `payload` holds the
whole app: `nodes` (spheres, areas, goals, projects, tasks, each with `id`, `kind`, `title`, `parent`, `status`),
`people`, `reminders`, `plans`, `events` and more. It is only as fresh as their last backup.
- Use it to avoid duplicates and to suggest a good place (`under.id`) for new items.
- Read only what the task needs. It is personal data: don't copy it elsewhere or repeat it back needlessly.

## Writing good suggestions
- Use their words. Short titles that start with a verb ("Call…", "Write…"). A handful of small, doable tasks beats a long list.
- Put the "why" in `notes` and one friendly line in `message`.
- Don't invent due dates; add one only when there's a real deadline.
- Things to raise with someone (a doctor, a counselor, a friend) go to **People** with `add_person` and `agenda` items,
  not as tasks. Use the name already in `people` if they're there.
- Never suggest text for their personal writing (such as *Who I am*): those words are always theirs.

## After sending
Tell the person it's waiting in their 📥 Inbox on the start page (a red dot shows on ⚙ Data). You can check `status` later to see what they
applied or skipped, and learn from it.
