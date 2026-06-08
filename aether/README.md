# Aether

Aether is a modern Flutter app for building a personal long-term memory layer
for deep Human-AI relationships.

The starter app stores and presents conversations, durable memories, goals, and
emotional context, then prepares a concise context packet that can be sent to an
AI companion.

## Tech stack

- Flutter
- Riverpod 2.x for state management
- Supabase for backend and database integration
- Clean Architecture by feature
- Material 3 dark theme with a calm, minimalist visual system

## Project structure

```text
lib/
  main.dart
  src/
    app/
      aether_app.dart
      theme/
        aether_theme.dart
    core/
      bootstrap/
        app_bootstrapper.dart
      config/
        supabase_config.dart
      providers/
        supabase_providers.dart
    features/
      memory/
        data/
          datasources/
          repositories/
        domain/
          entities/
          repositories/
        presentation/
          providers/
          screens/
          widgets/
```

## Supabase setup

Pass Supabase credentials at runtime with Dart defines:

```sh
flutter run \
  --dart-define=SUPABASE_URL=https://your-project.supabase.co \
  --dart-define=SUPABASE_PUBLISHABLE_KEY=your-publishable-key
```

The app currently uses a seeded local repository so it can run without backend
credentials. The Supabase client provider and bootstrap are ready for a remote
repository implementation. `SUPABASE_ANON_KEY` is also accepted as a legacy
fallback for older Supabase projects.

## Development

```sh
flutter pub get
flutter analyze
flutter test
```
