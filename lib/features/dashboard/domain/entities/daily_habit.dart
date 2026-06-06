class DailyHabit {
  const DailyHabit({
    required this.id,
    required this.title,
    required this.description,
    required this.supportivePrompt,
    this.isCompleted = false,
  });

  final String id;
  final String title;
  final String description;
  final String supportivePrompt;
  final bool isCompleted;

  DailyHabit copyWith({bool? isCompleted}) {
    return DailyHabit(
      id: id,
      title: title,
      description: description,
      supportivePrompt: supportivePrompt,
      isCompleted: isCompleted ?? this.isCompleted,
    );
  }
}
