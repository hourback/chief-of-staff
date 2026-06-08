# AGENTS.md

## Cursor Cloud specific instructions

### Repository layout

`main` contains only the product README. The runnable **Eve** Flutter app lives on branch `origin/cursor/create-eve-flutter-app-7684` (daily accountability dashboard). A companion **Aether** app (memory layer) is on `origin/cursor/create-aether-flutter-3975` under `aether/`.

For Eve development, check out the Eve branch (or a branch based on it) before running Flutter commands.

### Services

| Service | Required? | Notes |
|---------|-----------|-------|
| Flutter SDK (stable, 3.24+) | Yes | Installed at `/opt/flutter`; on `PATH` via `~/.bashrc` |
| Chrome | Yes (web) | Preferred for Cloud Agent GUI demos: `flutter run -d chrome` |
| Linux desktop toolchain | Optional | `ninja-build`, `libgtk-3-dev` installed for `flutter run -d linux` |
| Android SDK / emulator | Optional | Not installed in this VM; use web or Linux desktop instead |
| Supabase | Optional | Only relevant for the Aether branch; Eve uses in-memory state |

No Docker, database, or backend server is required for Eve.

### Common commands (Eve app root)

See the Eve branch `README.md` for the canonical list. Quick reference:

- **Dependencies:** `flutter pub get`
- **Lint:** `flutter analyze` (deprecation infos for `withOpacity` are expected on current Flutter)
- **Tests:** `flutter test` (widget tests may need a larger viewport / scroll helpers because habits render inside a `CustomScrollView`)
- **Run (web):** `flutter run -d chrome --web-port=8080 --web-hostname=0.0.0.0`
- **Run (Linux):** `flutter run -d linux`

### Platform folders

The Eve scaffold originally had no `web/` or `linux/` directories. If they are missing after checkout, generate them once with:

```bash
flutter create . --platforms=web,linux --project-name eve
```

### Gotchas

- `flutter test` uses an 800×600 viewport; habit cards below the fold can cause tap/find failures unless the test scrolls or uses a taller `tester.view.physicalSize`.
- `main` alone cannot run `flutter pub get`; always work from the Eve (or Aether) branch.
- Flutter is pinned under `/opt/flutter` (not via package manager). Do not re-clone on every session; the update script only refreshes Dart packages.
