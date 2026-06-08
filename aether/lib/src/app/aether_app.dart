import 'package:flutter/material.dart';

import '../features/memory/presentation/screens/memory_home_screen.dart';
import 'theme/aether_theme.dart';

class AetherApp extends StatelessWidget {
  const AetherApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Aether',
      debugShowCheckedModeBanner: false,
      theme: AetherTheme.dark,
      home: const MemoryHomeScreen(),
    );
  }
}
