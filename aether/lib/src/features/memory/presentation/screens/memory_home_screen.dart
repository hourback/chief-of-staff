import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../domain/entities/context_packet.dart';
import '../providers/memory_providers.dart';
import '../widgets/aether_panel.dart';
import '../widgets/context_prompt_card.dart';
import '../widgets/goal_card.dart';
import '../widgets/memory_card.dart';

class MemoryHomeScreen extends ConsumerWidget {
  const MemoryHomeScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final packet = ref.watch(dailyContextPacketProvider);

    return Scaffold(
      body: DecoratedBox(
        decoration: const BoxDecoration(
          gradient: LinearGradient(
            begin: Alignment.topLeft,
            end: Alignment.bottomRight,
            colors: [Color(0xFF071017), Color(0xFF0A1620), Color(0xFF11172A)],
          ),
        ),
        child: SafeArea(
          child: packet.when(
            data: (contextPacket) => _MemoryDashboard(packet: contextPacket),
            error: (error, stackTrace) => _ErrorState(error: error),
            loading: () => const _LoadingState(),
          ),
        ),
      ),
    );
  }
}

class _MemoryDashboard extends StatelessWidget {
  const _MemoryDashboard({required this.packet});

  final ContextPacket packet;

  @override
  Widget build(BuildContext context) {
    return LayoutBuilder(
      builder: (context, constraints) {
        final isWide = constraints.maxWidth >= 880;
        final cardWidth = isWide
            ? (constraints.maxWidth.clamp(0, 1120) - 72) / 2
            : constraints.maxWidth;

        return SingleChildScrollView(
          padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 18),
          child: Center(
            child: ConstrainedBox(
              constraints: const BoxConstraints(maxWidth: 1120),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  _Hero(packet: packet),
                  const SizedBox(height: 28),
                  ContextPromptCard(packet: packet),
                  const SizedBox(height: 28),
                  _SectionHeader(
                    title: 'Retrieved memories',
                    subtitle:
                        'A compact set of durable context selected for this conversation.',
                    trailing: '${packet.memories.length} active',
                  ),
                  const SizedBox(height: 16),
                  Wrap(
                    spacing: 24,
                    runSpacing: 24,
                    children: [
                      for (final memory in packet.memories)
                        SizedBox(
                          width: cardWidth.toDouble(),
                          child: MemoryCard(memory: memory),
                        ),
                    ],
                  ),
                  const SizedBox(height: 28),
                  _SectionHeader(
                    title: 'Long-term goals',
                    subtitle:
                        'The goals Aether keeps in view while shaping AI context.',
                  ),
                  const SizedBox(height: 16),
                  Wrap(
                    spacing: 24,
                    runSpacing: 24,
                    children: [
                      for (final goal in packet.goals)
                        SizedBox(
                          width: cardWidth.toDouble(),
                          child: GoalCard(goal: goal),
                        ),
                    ],
                  ),
                  const SizedBox(height: 36),
                ],
              ),
            ),
          ),
        );
      },
    );
  }
}

class _Hero extends StatelessWidget {
  const _Hero({required this.packet});

  final ContextPacket packet;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);

    return AetherPanel(
      padding: const EdgeInsets.all(30),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Container(
                width: 48,
                height: 48,
                decoration: BoxDecoration(
                  shape: BoxShape.circle,
                  gradient: LinearGradient(
                    colors: [
                      theme.colorScheme.primary,
                      theme.colorScheme.secondary,
                    ],
                  ),
                ),
                child: const Icon(Icons.all_inclusive_rounded),
              ),
              const SizedBox(width: 14),
              Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text('Aether', style: theme.textTheme.titleLarge),
                  Text(
                    'Long-term memory for Human-AI continuity',
                    style: theme.textTheme.bodyMedium,
                  ),
                ],
              ),
            ],
          ),
          const SizedBox(height: 30),
          Text(
            'A calm memory layer for deep AI relationships.',
            style: theme.textTheme.displaySmall,
          ),
          const SizedBox(height: 18),
          Text(
            'Store conversations, organize emotional context, track durable goals, and retrieve the right memories before sending context to an AI.',
            style: theme.textTheme.bodyLarge?.copyWith(
              color: Colors.white.withValues(alpha: 0.74),
            ),
          ),
          const SizedBox(height: 26),
          Wrap(
            spacing: 12,
            runSpacing: 12,
            children: [
              _SignalPill(
                icon: Icons.forum_outlined,
                label: packet.activeThread.title,
              ),
              _SignalPill(
                icon: Icons.psychology_alt_outlined,
                label: '${packet.activeThread.memoryCount} memories',
              ),
              _SignalPill(
                icon: Icons.favorite_border_rounded,
                label: packet.emotionalSignal.label,
              ),
            ],
          ),
        ],
      ),
    );
  }
}

class _SectionHeader extends StatelessWidget {
  const _SectionHeader({
    required this.title,
    required this.subtitle,
    this.trailing,
  });

  final String title;
  final String subtitle;
  final String? trailing;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);

    return Row(
      crossAxisAlignment: CrossAxisAlignment.end,
      children: [
        Expanded(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(title, style: theme.textTheme.headlineSmall),
              const SizedBox(height: 6),
              Text(subtitle, style: theme.textTheme.bodyMedium),
            ],
          ),
        ),
        if (trailing != null) ...[
          const SizedBox(width: 16),
          Text(
            trailing!,
            style: theme.textTheme.labelLarge?.copyWith(
              color: theme.colorScheme.primary,
            ),
          ),
        ],
      ],
    );
  }
}

class _SignalPill extends StatelessWidget {
  const _SignalPill({required this.icon, required this.label});

  final IconData icon;
  final String label;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);

    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 10),
      decoration: BoxDecoration(
        borderRadius: BorderRadius.circular(999),
        color: Colors.white.withValues(alpha: 0.06),
        border: Border.all(color: Colors.white.withValues(alpha: 0.08)),
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          Icon(icon, size: 17, color: theme.colorScheme.primary),
          const SizedBox(width: 8),
          Text(label, style: theme.textTheme.labelLarge),
        ],
      ),
    );
  }
}

class _LoadingState extends StatelessWidget {
  const _LoadingState();

  @override
  Widget build(BuildContext context) {
    return const Center(child: CircularProgressIndicator());
  }
}

class _ErrorState extends StatelessWidget {
  const _ErrorState({required this.error});

  final Object error;

  @override
  Widget build(BuildContext context) {
    return Center(
      child: Padding(
        padding: const EdgeInsets.all(24),
        child: Text('Aether could not load memory context: $error'),
      ),
    );
  }
}
