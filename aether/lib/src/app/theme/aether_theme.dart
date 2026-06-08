import 'package:flutter/material.dart';

class AetherTheme {
  const AetherTheme._();

  static const Color ink = Color(0xFF071017);
  static const Color midnight = Color(0xFF0D1822);
  static const Color surface = Color(0xFF111E29);
  static const Color surfaceSoft = Color(0xFF172634);
  static const Color mist = Color(0xFFE7EEF4);
  static const Color muted = Color(0xFF96A8B6);
  static const Color aetherBlue = Color(0xFF85D8FF);
  static const Color lavender = Color(0xFFB8A8FF);
  static const Color sage = Color(0xFFAAD6C2);

  static ThemeData get dark {
    final colorScheme = ColorScheme.fromSeed(
      brightness: Brightness.dark,
      seedColor: aetherBlue,
      primary: aetherBlue,
      secondary: lavender,
      tertiary: sage,
      surface: surface,
    );

    return ThemeData(
      useMaterial3: true,
      brightness: Brightness.dark,
      scaffoldBackgroundColor: ink,
      colorScheme: colorScheme,
      fontFamily: 'System',
      appBarTheme: const AppBarTheme(
        backgroundColor: Colors.transparent,
        elevation: 0,
        centerTitle: false,
        foregroundColor: mist,
      ),
      cardTheme: CardThemeData(
        color: surface.withValues(alpha: 0.78),
        elevation: 0,
        margin: EdgeInsets.zero,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(28),
          side: BorderSide(color: Colors.white.withValues(alpha: 0.08)),
        ),
      ),
      chipTheme: ChipThemeData(
        backgroundColor: surfaceSoft,
        selectedColor: aetherBlue.withValues(alpha: 0.16),
        labelStyle: const TextStyle(color: mist),
        side: BorderSide(color: Colors.white.withValues(alpha: 0.08)),
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(999)),
      ),
      textTheme: const TextTheme(
        displaySmall: TextStyle(
          color: mist,
          fontSize: 42,
          fontWeight: FontWeight.w700,
          letterSpacing: -1.4,
          height: 1.02,
        ),
        headlineSmall: TextStyle(
          color: mist,
          fontSize: 24,
          fontWeight: FontWeight.w700,
          letterSpacing: -0.5,
        ),
        titleLarge: TextStyle(
          color: mist,
          fontSize: 20,
          fontWeight: FontWeight.w700,
          letterSpacing: -0.3,
        ),
        titleMedium: TextStyle(
          color: mist,
          fontSize: 16,
          fontWeight: FontWeight.w600,
        ),
        bodyLarge: TextStyle(color: mist, fontSize: 16, height: 1.55),
        bodyMedium: TextStyle(color: muted, fontSize: 14, height: 1.5),
        labelLarge: TextStyle(
          color: mist,
          fontSize: 13,
          fontWeight: FontWeight.w700,
          letterSpacing: 0.2,
        ),
      ),
    );
  }
}
