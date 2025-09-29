import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:integration_test/integration_test.dart';
import 'package:marketplace_mobile/main.dart' as app;

void main() {
  IntegrationTestWidgetsFlutterBinding.ensureInitialized();

  group('Marketplace App Integration Tests', () {
    testWidgets('App launches and shows login screen', (WidgetTester tester) async {
      app.main();
      await tester.pumpAndSettle();

      // Verify that the login screen is displayed
      expect(find.text('Marketplace'), findsOneWidget);
      expect(find.text('Connectez-vous à votre compte'), findsOneWidget);
    });

    testWidgets('User can navigate to register screen', (WidgetTester tester) async {
      app.main();
      await tester.pumpAndSettle();

      // Tap on register button
      await tester.tap(find.text('Créer un compte'));
      await tester.pumpAndSettle();

      // Verify that the register screen is displayed
      expect(find.text('Créer un compte'), findsOneWidget);
    });

    testWidgets('User can fill login form', (WidgetTester tester) async {
      app.main();
      await tester.pumpAndSettle();

      // Fill email field
      await tester.enterText(find.byType(TextField).first, 'test@example.com');
      
      // Fill password field
      await tester.enterText(find.byType(TextField).last, 'password123');
      
      // Verify that the fields are filled
      expect(find.text('test@example.com'), findsOneWidget);
      expect(find.text('password123'), findsOneWidget);
    });
  });
}

