import 'package:eve/core/theme/app_colors.dart';
import 'package:flutter/material.dart';

abstract final class AppTheme {
  static ThemeData light() {
    final colorScheme = ColorScheme.fromSeed(
      seedColor: AppColors.seed,
      brightness: Brightness.light,
      primary: AppColors.sageDark,
      secondary: AppColors.blush,
      surface: AppColors.surface,
    );

    return ThemeData(
      useMaterial3: true,
      colorScheme: colorScheme,
      scaffoldBackgroundColor: AppColors.cream,
      textTheme: _textTheme,
      cardTheme: CardThemeData(
        color: AppColors.surface,
        elevation: 0,
        margin: EdgeInsets.zero,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(28),
          side: BorderSide(color: AppColors.sage.withOpacity(0.18)),
        ),
      ),
      checkboxTheme: CheckboxThemeData(
        fillColor: WidgetStateProperty.resolveWith((states) {
          if (states.contains(WidgetState.selected)) {
            return AppColors.sageDark;
          }
          return Colors.transparent;
        }),
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(6)),
      ),
      inputDecorationTheme: InputDecorationTheme(
        filled: true,
        fillColor: AppColors.mist.withOpacity(0.48),
        border: OutlineInputBorder(
          borderRadius: BorderRadius.circular(24),
          borderSide: BorderSide.none,
        ),
        focusedBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(24),
          borderSide: const BorderSide(color: AppColors.sageDark, width: 1.4),
        ),
        contentPadding: const EdgeInsets.all(20),
      ),
    );
  }

  static const _textTheme = TextTheme(
    displaySmall: TextStyle(
      color: AppColors.ink,
      fontSize: 36,
      fontWeight: FontWeight.w700,
      letterSpacing: -1.2,
      height: 1.05,
    ),
    headlineMedium: TextStyle(
      color: AppColors.ink,
      fontSize: 26,
      fontWeight: FontWeight.w700,
      letterSpacing: -0.7,
    ),
    titleLarge: TextStyle(
      color: AppColors.ink,
      fontSize: 20,
      fontWeight: FontWeight.w700,
    ),
    titleMedium: TextStyle(
      color: AppColors.ink,
      fontSize: 16,
      fontWeight: FontWeight.w700,
    ),
    bodyLarge: TextStyle(
      color: AppColors.ink,
      fontSize: 16,
      height: 1.45,
    ),
    bodyMedium: TextStyle(
      color: AppColors.mutedInk,
      fontSize: 14,
      height: 1.45,
    ),
    labelLarge: TextStyle(
      color: AppColors.sageDark,
      fontSize: 14,
      fontWeight: FontWeight.w700,
      letterSpacing: 0.1,
    ),
  );
}
