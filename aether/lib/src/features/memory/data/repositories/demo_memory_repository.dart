import '../../domain/entities/context_packet.dart';
import '../../domain/repositories/memory_repository.dart';
import '../datasources/memory_seed_data_source.dart';

class DemoMemoryRepository implements MemoryRepository {
  const DemoMemoryRepository(this._seedDataSource);

  final MemorySeedDataSource _seedDataSource;

  @override
  Future<ContextPacket> getDailyContextPacket() {
    return _seedDataSource.getDailyContextPacket();
  }
}
