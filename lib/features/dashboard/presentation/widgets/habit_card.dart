import 'package:eve/core/theme/app_colors.dart';
import 'package:eve/features/dashboard/domain/entities/daily_habit.dart';
import 'package:flutter/material.dart';

class HabitCard extends StatelessWidget {
  const HabitCard({
    required this.habit,
    required this.icon,
    required this.accentColor,
    required this.onChanged,
    super.key,
  });

  final DailyHabit habit;
  final IconData icon;
  final Color accentColor;
  final ValueChanged<bool?> onChanged;

  @override
  Widget build(BuildContext context) {
    final textTheme = Theme.of(context).textTheme;

    return AnimatedContainer(
      duration: const Duration(milliseconds: 220),
      curve: Curves.easeOutCubic,
      decoration: BoxDecoration(
        color: habit.isCompleted
            ? accentColor.withOpacity(0.24)
            : AppColors.surface,
        borderRadius: BorderRadius.circular(28),
        border: Border.all(
          color: habit.isCompleted
              ? accentColor.withOpacity(0.72)
              : AppColors.sage.withOpacity(0.18),
        ),
        boxShadow: [
          BoxShadow(
            color: AppColors.sageDark.withOpacity(0.07),
            blurRadius: 28,
            offset: const Offset(0, 16),
          ),
        ],
      ),
      child: InkWell(
        borderRadius: BorderRadius.circular(28),
        onTap: () => onChanged(!habit.isCompleted),
        child: Padding(
          padding: const EdgeInsets.all(18),
          child: Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Container(
                width: 48,
                height: 48,
                decoration: BoxDecoration(
                  color: accentColor.withOpacity(0.28),
                  borderRadius: BorderRadius.circular(18),
                ),
                child: Icon(icon, color: AppColors.sageDark),
              ),
              const SizedBox(width: 14),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Expanded(
                          child: Text(habit.title, style: textTheme.titleMedium),
                        ),
                        Checkbox(
                          value: habit.isCompleted,
                          onChanged: onChanged,
                          semanticLabel: habit.title,
                        ),
                      ],
                    ),
                    Text(habit.description, style: textTheme.bodyMedium),
                    const SizedBox(height: 12),
                    Text(
                      habit.supportivePrompt,
                      style: textTheme.labelLarge?.copyWith(
                        color: AppColors.sageDark,
                      ),
                    ),
                  ],
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
