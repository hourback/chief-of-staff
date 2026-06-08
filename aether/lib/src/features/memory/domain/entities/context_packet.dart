import 'aether_memory.dart';
import 'conversation_thread.dart';
import 'emotional_signal.dart';
import 'long_term_goal.dart';

class ContextPacket {
  const ContextPacket({
    required this.activeThread,
    required this.memories,
    required this.goals,
    required this.emotionalSignal,
    required this.aiPrompt,
  });

  final ConversationThread activeThread;
  final List<AetherMemory> memories;
  final List<LongTermGoal> goals;
  final EmotionalSignal emotionalSignal;
  final String aiPrompt;
}
