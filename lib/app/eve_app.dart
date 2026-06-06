import 'package:eve/core/theme/app_theme.dart';
import 'package:eve/features/dashboard/presentation/pages/daily_dashboard_page.dart';
import 'package:flutter/material.dart';

class EveApp extends StatelessWidget {
  const EveApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Eve',
      debugShowCheckedModeBanner: false,
      theme: AppTheme.light(),
      home: const DailyDashboardPage(),
    );
  }
}
