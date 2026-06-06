import 'package:eve/core/theme/app_colors.dart';
import 'package:eve/features/dashboard/domain/entities/dashboard_state.dart';
import 'package:flutter/material.dart';

class StreakCard extends StatelessWidget {
  const StreakCard({required this.state, super.key});

  final DashboardState state;

  @override
  Widget build(BuildContext context) {
    final textTheme = Theme.of(context).textTheme;
    final completed = state.completedHabits;
    final total = state.habits.length;

    return Card(
      child: Padding(
        padding: const EdgeInsets.all(22),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                Container(
                  width: 50,
                  height: 50,
                  decoration: BoxDecoration(
                    color: AppColors.honey.withOpacity(0.8),
                    borderRadius: BorderRadius.circular(18),
                  ),
                  child: const Icon(
                    Icons.local_fire_department_rounded,
                    color: Color(0xFF9C6A20),
                  ),
                ),
                const SizedBox(width: 14),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        '${state.streakCount} day streak',
                        style: textTheme.titleLarge,
                      ),
                      Text(
                        '$completed of $total anchors complete',
                        style: textTheme.bodyMedium,
                      ),
                    ],
                  ),
                ),
              ],
            ),
            const SizedBox(height: 18),
            ClipRRect(
              borderRadius: BorderRadius.circular(999),
              child: LinearProgressIndicator(
                value: state.completionProgress,
                minHeight: 12,
                backgroundColor: AppColors.mist,
                color: AppColors.sageDark,
              ),
            ),
          ],
        ),
      ),
    );
  }
}
