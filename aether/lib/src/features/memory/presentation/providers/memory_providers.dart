import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../../../core/providers/supabase_providers.dart';
import '../../data/datasources/memory_seed_data_source.dart';
import '../../data/repositories/demo_memory_repository.dart';
import '../../domain/entities/context_packet.dart';
import '../../domain/repositories/memory_repository.dart';

final memorySeedDataSourceProvider = Provider<MemorySeedDataSource>((ref) {
  return const MemorySeedDataSource();
});

final memoryRepositoryProvider = Provider<MemoryRepository>((ref) {
  // Reading the client here makes the dependency explicit for the upcoming
  // Supabase-backed repository while keeping the starter app runnable offline.
  ref.watch(supabaseClientProvider);

  return DemoMemoryRepository(ref.watch(memorySeedDataSourceProvider));
});

final dailyContextPacketProvider = FutureProvider<ContextPacket>((ref) {
  return ref.watch(memoryRepositoryProvider).getDailyContextPacket();
});
