import 'package:flutter/widgets.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import 'src/app/aether_app.dart';
import 'src/core/bootstrap/app_bootstrapper.dart';

Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();
  await AppBootstrapper.initialize();

  runApp(const ProviderScope(child: AetherApp()));
}
