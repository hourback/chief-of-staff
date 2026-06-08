class SupabaseConfig {
  const SupabaseConfig({
    required this.url,
    required this.publishableKey,
    required this.legacyAnonKey,
  });

  static const fromEnvironment = SupabaseConfig(
    url: String.fromEnvironment('SUPABASE_URL'),
    publishableKey: String.fromEnvironment('SUPABASE_PUBLISHABLE_KEY'),
    legacyAnonKey: String.fromEnvironment('SUPABASE_ANON_KEY'),
  );

  final String url;
  final String publishableKey;
  final String legacyAnonKey;

  String get apiKey =>
      publishableKey.isNotEmpty ? publishableKey : legacyAnonKey;

  bool get isConfigured => url.isNotEmpty && apiKey.isNotEmpty;
}
