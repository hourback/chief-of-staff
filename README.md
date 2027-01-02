# Eve - Personal Chief of Staff

An Android app designed to help overwhelmed, procrastinating, and traumatized individuals rebuild their lives through daily structure and accountability.

Built with love.

---

## December 2026: fresh start as an offline web app

The June 2026 Flutter experiments stay on the `cursor/*` branches for history. From here, Chief of
Staff is a phone-first, offline web app (PWA): plain `index.html` + `sw.js` + manifest, no build step.

**First module: the life map (task system).** Five kinds of item, biggest to smallest:
Sphere of life › Area › Goal › Project › Task. Each item lives in one place in the map, and can also
be linked to anything else (*serves*, *is also part of*, *is blocked by*, *is waiting on*). The Today
view shows each task with **why** it matters.

Data stays on the device (localStorage key `chief-of-staff-v1`), with JSON export and import.

Run locally: `python3 -m http.server 8000`, then open http://localhost:8000/

See `HANDOFF.md` to pick up development.

## License

Copyright (c) 2026-2027 Ali J. Nabavi. All rights reserved. The code is public to read, not to copy or reuse. See [LICENSE](LICENSE).
