import '../entities/context_packet.dart';

abstract class MemoryRepository {
  Future<ContextPacket> getDailyContextPacket();
}
