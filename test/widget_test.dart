import 'package:eve/app/eve_app.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

void main() {
  testWidgets('renders the Eve daily dashboard', (tester) async {
    await tester.pumpWidget(const ProviderScope(child: EveApp()));

    expect(find.text('Good morning, I\'m Eve.'), findsOneWidget);
    expect(find.text('Today\'s anchors'), findsOneWidget);
    expect(find.text('Ground your body'), findsOneWidget);
    expect(find.text('Choose one next step'), findsOneWidget);
    expect(find.text('Reach for support'), findsOneWidget);
    expect(find.text('Close the loop'), findsOneWidget);
    expect(find.text('Gentle notes'), findsOneWidget);
  });

  testWidgets('checking all habits advances the streak', (tester) async {
    await tester.pumpWidget(const ProviderScope(child: EveApp()));

    expect(find.text('2 day streak'), findsOneWidget);

    for (final title in [
      'Ground your body',
      'Choose one next step',
      'Reach for support',
      'Close the loop',
    ]) {
      await tester.tap(find.widgetWithText(InkWell, title));
      await tester.pumpAndSettle();
    }

    expect(find.text('3 day streak'), findsOneWidget);
    expect(find.text('4 of 4 anchors complete'), findsOneWidget);
  });

  testWidgets('accepts gentle notes', (tester) async {
    await tester.pumpWidget(const ProviderScope(child: EveApp()));

    await tester.enterText(
      find.byType(TextFormField),
      'I will start with one compassionate email.',
    );
    await tester.pump();

    expect(
      find.text('I will start with one compassionate email.'),
      findsOneWidget,
    );
  });
}
