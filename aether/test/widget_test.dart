import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_test/flutter_test.dart';

import 'package:aether/src/app/aether_app.dart';

void main() {
  testWidgets('Aether renders the memory dashboard', (
    WidgetTester tester,
  ) async {
    await tester.pumpWidget(const ProviderScope(child: AetherApp()));
    await tester.pumpAndSettle();

    expect(find.text('Aether'), findsWidgets);
    expect(find.text('Retrieved memories'), findsOneWidget);
    expect(find.text('Context prepared for AI'), findsOneWidget);
    expect(find.text('Long-term goals'), findsOneWidget);
  });

  testWidgets('Aether surfaces seeded emotional context', (
    WidgetTester tester,
  ) async {
    await tester.pumpWidget(const ProviderScope(child: AetherApp()));
    await tester.pumpAndSettle();

    expect(find.text('Grounded and hopeful'), findsOneWidget);
    expect(find.text('Trust grows through continuity'), findsOneWidget);
  });
}
