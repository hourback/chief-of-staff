import 'package:eve/core/theme/app_colors.dart';
import 'package:eve/features/dashboard/presentation/controllers/dashboard_controller.dart';
import 'package:eve/features/dashboard/presentation/widgets/habit_card.dart';
import 'package:eve/features/dashboard/presentation/widgets/notes_card.dart';
import 'package:eve/features/dashboard/presentation/widgets/section_header.dart';
import 'package:eve/features/dashboard/presentation/widgets/streak_card.dart';
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

class DailyDashboardPage extends ConsumerWidget {
  const DailyDashboardPage({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final dashboard = ref.watch(dashboardControllerProvider);
    final controller = ref.read(dashboardControllerProvider.notifier);

    return Scaffold(
      body: SafeArea(
        child: CustomScrollView(
          slivers: [
            SliverPadding(
              padding: const EdgeInsets.fromLTRB(20, 20, 20, 36),
              sliver: SliverList.list(
                children: [
                  const _DashboardHero(),
                  const SizedBox(height: 20),
                  StreakCard(state: dashboard),
                  const SizedBox(height: 28),
                  const SectionHeader(
                    title: 'Today\'s anchors',
                    subtitle:
                        'Four steady practices to help you move with care.',
                  ),
                  const SizedBox(height: 14),
                  for (final habit in dashboard.habits) ...[
                    HabitCard(
                      habit: habit,
                      icon: _iconForHabit(habit.id),
                      accentColor: _accentForHabit(habit.id),
                      onChanged: (_) => controller.toggleHabit(habit.id),
                    ),
                    const SizedBox(height: 14),
                  ],
                  const SizedBox(height: 14),
                  NotesCard(
                    initialNotes: dashboard.notes,
                    onChanged: controller.updateNotes,
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }

  static IconData _iconForHabit(String habitId) {
    return switch (habitId) {
      'ground' => Icons.spa_rounded,
      'prioritize' => Icons.flag_rounded,
      'connect' => Icons.favorite_rounded,
      'close' => Icons.nights_stay_rounded,
      _ => Icons.check_circle_rounded,
    };
  }

  static Color _accentForHabit(String habitId) {
    return switch (habitId) {
      'ground' => AppColors.mist,
      'prioritize' => AppColors.honey,
      'connect' => AppColors.blush,
      'close' => AppColors.lavender,
      _ => AppColors.sage,
    };
  }
}

class _DashboardHero extends StatelessWidget {
  const _DashboardHero();

  @override
  Widget build(BuildContext context) {
    final textTheme = Theme.of(context).textTheme;

    return Container(
      decoration: BoxDecoration(
        borderRadius: BorderRadius.circular(36),
        gradient: const LinearGradient(
          begin: Alignment.topLeft,
          end: Alignment.bottomRight,
          colors: [
            AppColors.mist,
            AppColors.cream,
            AppColors.blush,
          ],
        ),
        boxShadow: [
          BoxShadow(
            color: AppColors.sageDark.withOpacity(0.09),
            blurRadius: 36,
            offset: const Offset(0, 18),
          ),
        ],
      ),
      child: Padding(
        padding: const EdgeInsets.all(28),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 8),
              decoration: BoxDecoration(
                color: Colors.white.withOpacity(0.56),
                borderRadius: BorderRadius.circular(999),
              ),
              child: Text(
                'Your personal Chief of Staff',
                style: textTheme.labelLarge,
              ),
            ),
            const SizedBox(height: 28),
            Text('Good morning, I\'m Eve.', style: textTheme.displaySmall),
            const SizedBox(height: 12),
            Text(
              'Let\'s make today smaller, safer, and more supported. '
              'We only need the next honest step.',
              style: textTheme.bodyLarge?.copyWith(color: AppColors.mutedInk),
            ),
          ],
        ),
      ),
    );
  }
}
