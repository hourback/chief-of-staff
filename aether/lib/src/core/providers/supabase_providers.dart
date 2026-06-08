import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:supabase_flutter/supabase_flutter.dart';

final supabaseClientProvider = Provider<SupabaseClient?>((ref) {
  try {
    if (!Supabase.instance.isInitialized) {
      return null;
    }

    return Supabase.instance.client;
  } catch (_) {
    return null;
  }
});
