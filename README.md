# Eve

Eve is a calm personal Chief of Staff and daily accountability companion for
people navigating procrastination, overwhelm, trauma, and nervous-system
shutdown.

The first screen is a nurturing daily dashboard with four gentle habits, a
reflection notes area, and a streak counter that rewards consistency without
shame.

## Tech stack

- Flutter 3.24+ with null safety
- Riverpod for state management
- Material 3
- Feature-first clean architecture

## Getting started

```bash
flutter pub get
flutter run
```

Run checks:

```bash
flutter analyze
flutter test
```

## Project structure

```text
lib/
  app/
    eve_app.dart
  core/
    theme/
      app_colors.dart
      app_theme.dart
  features/
    dashboard/
      domain/
        entities/
          daily_habit.dart
          dashboard_state.dart
      presentation/
        controllers/
          dashboard_controller.dart
        pages/
          daily_dashboard_page.dart
        widgets/
          habit_card.dart
          notes_card.dart
          section_header.dart
          streak_card.dart
test/
  widget_test.dart
```

## Product principles

- Small next steps over pressure.
- Accountability that feels safe, warm, and relational.
- Progress tracking that reinforces self-trust.
- A soft visual system with sage, cream, blush, lavender, and warm neutrals.
