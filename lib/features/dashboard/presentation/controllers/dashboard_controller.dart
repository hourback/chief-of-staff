import 'package:eve/features/dashboard/domain/entities/daily_habit.dart';
import 'package:eve/features/dashboard/domain/entities/dashboard_state.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

final dashboardControllerProvider =
    StateNotifierProvider<DashboardController, DashboardState>(
  (ref) => DashboardController(),
);

class DashboardController extends StateNotifier<DashboardState> {
  DashboardController()
      : super(
          DashboardState(
            habits: _initialHabits,
            notes: '',
            streakCount: 2,
            today: DateTime.now(),
            lastCompletionDate: DateTime.now().subtract(
              const Duration(days: 1),
            ),
          ),
        );

  static const _initialHabits = [
    DailyHabit(
      id: 'ground',
      title: 'Ground your body',
      description: 'Take three slow breaths and notice one safe thing nearby.',
      supportivePrompt: 'Begin with your nervous system, not your task list.',
    ),
    DailyHabit(
      id: 'prioritize',
      title: 'Choose one next step',
      description: 'Name the smallest action that would make today lighter.',
      supportivePrompt: 'Clarity beats pressure. One step is enough.',
    ),
    DailyHabit(
      id: 'connect',
      title: 'Reach for support',
      description: 'Send a check-in, ask for help, or share one honest update.',
      supportivePrompt: 'Accountability can be warm and relational.',
    ),
    DailyHabit(
      id: 'close',
      title: 'Close the loop',
      description: 'Celebrate what moved and release what did not.',
      supportivePrompt: 'Finishing the day gently teaches your brain safety.',
    ),
  ];

  void toggleHabit(String habitId) {
    final habits = [
      for (final habit in state.habits)
        if (habit.id == habitId)
          habit.copyWith(isCompleted: !habit.isCompleted)
        else
          habit,
    ];

    final nextState = state.copyWith(habits: habits);
    state = _withStreakProgress(nextState);
  }

  void updateNotes(String notes) {
    state = state.copyWith(notes: notes);
  }

  DashboardState _withStreakProgress(DashboardState nextState) {
    if (!nextState.isDailyPracticeComplete) {
      return nextState;
    }

    final today = DateTime(
      nextState.today.year,
      nextState.today.month,
      nextState.today.day,
    );
    final lastCompletionDate = nextState.lastCompletionDate;

    if (lastCompletionDate != null && _isSameDay(lastCompletionDate, today)) {
      return nextState;
    }

    final keepsStreak = lastCompletionDate != null &&
        _isSameDay(lastCompletionDate, today.subtract(const Duration(days: 1)));

    return nextState.copyWith(
      streakCount: keepsStreak ? nextState.streakCount + 1 : 1,
      lastCompletionDate: today,
    );
  }

  bool _isSameDay(DateTime first, DateTime second) {
    return first.year == second.year &&
        first.month == second.month &&
        first.day == second.day;
  }
}
