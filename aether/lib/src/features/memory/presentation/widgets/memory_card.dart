import 'package:flutter/material.dart';

import '../../domain/entities/aether_memory.dart';
import 'aether_panel.dart';

class MemoryCard extends StatelessWidget {
  const MemoryCard({required this.memory, super.key});

  final AetherMemory memory;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);

    return AetherPanel(
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Icon(_iconForKind(memory.kind), size: 18),
              const SizedBox(width: 8),
              Expanded(
                child: Text(memory.title, style: theme.textTheme.titleMedium),
              ),
              Text(
                '${(memory.relevanceScore * 100).round()}%',
                style: theme.textTheme.labelLarge?.copyWith(
                  color: theme.colorScheme.primary,
                ),
              ),
            ],
          ),
          const SizedBox(height: 12),
          Text(memory.summary, style: theme.textTheme.bodyMedium),
          const SizedBox(height: 16),
          Wrap(
            spacing: 8,
            runSpacing: 8,
            children: [
              for (final tag in memory.tags)
                Chip(label: Text(tag), visualDensity: VisualDensity.compact),
            ],
          ),
        ],
      ),
    );
  }

  IconData _iconForKind(MemoryKind kind) {
    return switch (kind) {
      MemoryKind.conversation => Icons.chat_bubble_outline_rounded,
      MemoryKind.preference => Icons.tune_rounded,
      MemoryKind.emotionalContext => Icons.favorite_border_rounded,
      MemoryKind.goal => Icons.flag_outlined,
      MemoryKind.insight => Icons.auto_awesome_outlined,
    };
  }
}
