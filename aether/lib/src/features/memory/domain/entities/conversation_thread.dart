class ConversationThread {
  const ConversationThread({
    required this.id,
    required this.title,
    required this.aiName,
    required this.lastMessagePreview,
    required this.memoryCount,
    required this.updatedAt,
  });

  final String id;
  final String title;
  final String aiName;
  final String lastMessagePreview;
  final int memoryCount;
  final DateTime updatedAt;
}
