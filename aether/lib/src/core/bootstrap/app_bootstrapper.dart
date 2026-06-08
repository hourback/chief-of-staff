import 'package:supabase_flutter/supabase_flutter.dart';

import '../config/supabase_config.dart';

class AppBootstrapper {
  const AppBootstrapper._();

  static Future<void> initialize({
    SupabaseConfig config = SupabaseConfig.fromEnvironment,
  }) async {
    if (!config.isConfigured) {
      return;
    }

    await Supabase.initialize(url: config.url, publishableKey: config.apiKey);
  }
}
