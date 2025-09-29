import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

/// Helper class for common test operations
class TestHelpers {
  /// Pump and settle with a delay
  static Future<void> pumpAndSettleWithDelay(
    WidgetTester tester, {
    Duration delay = const Duration(milliseconds: 100),
  }) async {
    await tester.pumpAndSettle();
    await tester.pump(delay);
  }

  /// Find widget by type and index
  static Finder findByTypeAndIndex<T>(int index) {
    return find.byType(T).at(index);
  }

  /// Find widget by key
  static Finder findByKey(String key) {
    return find.byKey(Key(key));
  }

  /// Find widget by text (case insensitive)
  static Finder findByTextIgnoreCase(String text) {
    return find.text(RegExp(text, caseSensitive: false));
  }

  /// Wait for widget to appear
  static Future<void> waitForWidget(
    WidgetTester tester,
    Finder finder, {
    Duration timeout = const Duration(seconds: 5),
  }) async {
    final endTime = DateTime.now().add(timeout);
    
    while (DateTime.now().isBefore(endTime)) {
      if (finder.evaluate().isNotEmpty) {
        return;
      }
      await tester.pump(const Duration(milliseconds: 100));
    }
    
    throw TimeoutException('Widget not found within timeout', timeout);
  }

  /// Mock user interaction
  static Future<void> mockUserInteraction(
    WidgetTester tester,
    String email,
    String password,
  ) async {
    // Find and fill email field
    final emailField = find.byType(TextField).first;
    await tester.enterText(emailField, email);
    
    // Find and fill password field
    final passwordField = find.byType(TextField).last;
    await tester.enterText(passwordField, password);
    
    // Tap login button
    await tester.tap(find.text('Se connecter'));
    await tester.pumpAndSettle();
  }
}

