enum MemoryKind { conversation, preference, emotionalContext, goal, insight }

class AetherMemory {
  const AetherMemory({
    required this.id,
    required this.title,
    required this.summary,
    required this.kind,
    required this.tags,
    required this.lastTouched,
    required this.relevanceScore,
  });

  final String id;
  final String title;
  final String summary;
  final MemoryKind kind;
  final List<String> tags;
  final DateTime lastTouched;
  final double relevanceScore;
}
