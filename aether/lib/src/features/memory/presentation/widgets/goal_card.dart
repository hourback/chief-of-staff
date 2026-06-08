import 'package:flutter/material.dart';

import '../../domain/entities/long_term_goal.dart';
import 'aether_panel.dart';

class GoalCard extends StatelessWidget {
  const GoalCard({required this.goal, super.key});

  final LongTermGoal goal;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);

    return AetherPanel(
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(goal.name, style: theme.textTheme.titleMedium),
          const SizedBox(height: 8),
          Text(goal.description, style: theme.textTheme.bodyMedium),
          const SizedBox(height: 18),
          ClipRRect(
            borderRadius: BorderRadius.circular(999),
            child: LinearProgressIndicator(
              minHeight: 8,
              value: goal.progress,
              backgroundColor: Colors.white.withValues(alpha: 0.08),
            ),
          ),
          const SizedBox(height: 14),
          Text(
            goal.nextGentleAction,
            style: theme.textTheme.bodyMedium?.copyWith(
              color: theme.colorScheme.tertiary,
            ),
          ),
        ],
      ),
    );
  }
}
