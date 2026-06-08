import 'package:flutter/material.dart';

import '../../domain/entities/context_packet.dart';
import 'aether_panel.dart';

class ContextPromptCard extends StatelessWidget {
  const ContextPromptCard({required this.packet, super.key});

  final ContextPacket packet;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);

    return AetherPanel(
      padding: const EdgeInsets.all(26),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text('Context prepared for AI', style: theme.textTheme.titleLarge),
          const SizedBox(height: 12),
          Text(packet.aiPrompt, style: theme.textTheme.bodyLarge),
          const SizedBox(height: 22),
          Container(
            width: double.infinity,
            padding: const EdgeInsets.all(18),
            decoration: BoxDecoration(
              borderRadius: BorderRadius.circular(22),
              color: theme.colorScheme.primary.withValues(alpha: 0.08),
              border: Border.all(
                color: theme.colorScheme.primary.withValues(alpha: 0.18),
              ),
            ),
            child: Text(
              packet.emotionalSignal.supportivePrompt,
              style: theme.textTheme.bodyMedium?.copyWith(
                color: theme.colorScheme.primary,
              ),
            ),
          ),
        ],
      ),
    );
  }
}
