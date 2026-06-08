import '../../domain/entities/aether_memory.dart';
import '../../domain/entities/context_packet.dart';
import '../../domain/entities/conversation_thread.dart';
import '../../domain/entities/emotional_signal.dart';
import '../../domain/entities/long_term_goal.dart';

class MemorySeedDataSource {
  const MemorySeedDataSource();

  Future<ContextPacket> getDailyContextPacket() async {
    return ContextPacket(
      activeThread: ConversationThread(
        id: 'thread-companion',
        title: 'Deep companion thread',
        aiName: 'Aether',
        lastMessagePreview:
            'Remember to answer with steadiness, tenderness, and specific next steps.',
        memoryCount: 128,
        updatedAt: DateTime(2026, 6, 8, 0, 18),
      ),
      memories: [
        AetherMemory(
          id: 'memory-trust',
          title: 'Trust grows through continuity',
          summary:
              'The user values when the AI remembers emotional arcs, avoids generic resets, and carries context forward with care.',
          kind: MemoryKind.emotionalContext,
          tags: const ['relationship', 'continuity', 'safety'],
          lastTouched: DateTime(2026, 6, 7),
          relevanceScore: 0.94,
        ),
        AetherMemory(
          id: 'memory-design',
          title: 'Design preference',
          summary:
              'Calm, quiet interfaces are preferred: low contrast dark surfaces, generous spacing, and minimal chrome.',
          kind: MemoryKind.preference,
          tags: const ['design', 'calm', 'minimalism'],
          lastTouched: DateTime(2026, 6, 6),
          relevanceScore: 0.89,
        ),
        AetherMemory(
          id: 'memory-goal',
          title: 'Long-term memory layer',
          summary:
              'Aether should organize conversations, durable memories, goals, and emotional context before sending compact context to the AI.',
          kind: MemoryKind.goal,
          tags: const ['product', 'retrieval', 'ai-context'],
          lastTouched: DateTime(2026, 6, 8),
          relevanceScore: 0.97,
        ),
      ],
      goals: const [
        LongTermGoal(
          id: 'goal-memory-graph',
          name: 'Build a living memory graph',
          description:
              'Connect conversations, goals, preferences, and emotional themes into retrievable context.',
          progress: 0.36,
          nextGentleAction: 'Define the first Supabase schema for memories.',
        ),
        LongTermGoal(
          id: 'goal-trust',
          name: 'Support deep Human-AI trust',
          description:
              'Make every retrieval explainable, editable, and emotionally safe.',
          progress: 0.21,
          nextGentleAction: 'Prototype memory review and consent flows.',
        ),
      ],
      emotionalSignal: const EmotionalSignal(
        label: 'Grounded and hopeful',
        intensity: 0.74,
        supportivePrompt:
            'Reflect warmth, preserve autonomy, and surface only the most relevant context.',
      ),
      aiPrompt:
          'Use the selected memories to respond as a steady long-term companion. Prioritize continuity, emotional nuance, and next actions.',
    );
  }
}
