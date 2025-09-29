import 'package:mockito/mockito.dart';
import 'package:marketplace_mobile/lib/services/auth_service.dart';

class MockAuthService extends Mock implements AuthService {
  @override
  Future<AuthResponse> login({
    required String email,
    required String password,
  }) async {
    return AuthResponse(
      user: User(
        id: 'test-user-id',
        email: email,
        name: 'Test User',
        role: 'CLIENT',
        phone: '+1234567890',
        createdAt: DateTime.now(),
      ),
      accessToken: 'mock-access-token',
      refreshToken: 'mock-refresh-token',
    );
  }

  @override
  Future<AuthResponse> register({
    required String email,
    required String password,
    required String name,
    required String role,
    String? phone,
  }) async {
    return AuthResponse(
      user: User(
        id: 'test-user-id',
        email: email,
        name: name,
        role: role,
        phone: phone,
        createdAt: DateTime.now(),
      ),
      accessToken: 'mock-access-token',
      refreshToken: 'mock-refresh-token',
    );
  }

  @override
  Future<User> getCurrentUser() async {
    return User(
      id: 'test-user-id',
      email: 'test@example.com',
      name: 'Test User',
      role: 'CLIENT',
      phone: '+1234567890',
      createdAt: DateTime.now(),
    );
  }

  @override
  Future<void> logout() async {
    // Mock logout
  }

  @override
  Future<bool> isAuthenticated() async {
    return true;
  }
}

