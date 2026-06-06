import 'package:eve/features/dashboard/domain/entities/daily_habit.dart';

class DashboardState {
  const DashboardState({
    required this.habits,
    required this.notes,
    required this.streakCount,
    required this.today,
    this.lastCompletionDate,
  });

  final List<DailyHabit> habits;
  final String notes;
  final int streakCount;
  final DateTime today;
  final DateTime? lastCompletionDate;

  int get completedHabits =>
      habits.where((habit) => habit.isCompleted).length;

  double get completionProgress {
    if (habits.isEmpty) {
      return 0;
    }
    return completedHabits / habits.length;
  }

  bool get isDailyPracticeComplete =>
      habits.isNotEmpty && completedHabits == habits.length;

  DashboardState copyWith({
    List<DailyHabit>? habits,
    String? notes,
    int? streakCount,
    DateTime? today,
    DateTime? lastCompletionDate,
  }) {
    return DashboardState(
      habits: habits ?? this.habits,
      notes: notes ?? this.notes,
      streakCount: streakCount ?? this.streakCount,
      today: today ?? this.today,
      lastCompletionDate: lastCompletionDate ?? this.lastCompletionDate,
    );
  }
}
