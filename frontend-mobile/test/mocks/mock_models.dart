import 'package:marketplace_mobile/lib/models/user.dart';
import 'package:marketplace_mobile/lib/models/service.dart';
import 'package:marketplace_mobile/lib/models/booking.dart';

class MockUser {
  static User create({
    String id = 'test-user-id',
    String email = 'test@example.com',
    String name = 'Test User',
    String role = 'CLIENT',
    String? phone,
    UserProfile? profile,
  }) {
    return User(
      id: id,
      email: email,
      name: name,
      role: role,
      phone: phone,
      profile: profile,
      createdAt: DateTime.now(),
    );
  }
}

class MockService {
  static Service create({
    String id = 'test-service-id',
    String title = 'Test Service',
    String description = 'Test service description',
    String category = 'Test Category',
    double priceMin = 50.0,
    double priceMax = 200.0,
    int? duration,
    List<String>? photos,
    bool isActive = true,
    ServiceProvider? provider,
  }) {
    return Service(
      id: id,
      title: title,
      description: description,
      category: category,
      priceMin: priceMin,
      priceMax: priceMax,
      duration: duration,
      photos: photos,
      isActive: isActive,
      createdAt: DateTime.now(),
      provider: provider ?? MockServiceProvider.create(),
    );
  }
}

class MockServiceProvider {
  static ServiceProvider create({
    String id = 'test-provider-id',
    String name = 'Test Provider',
    UserProfile? profile,
  }) {
    return ServiceProvider(
      id: id,
      name: name,
      profile: profile,
    );
  }
}

class MockBooking {
  static Booking create({
    String id = 'test-booking-id',
    String serviceId = 'test-service-id',
    String clientId = 'test-client-id',
    String providerId = 'test-provider-id',
    BookingStatus status = BookingStatus.requested,
    DateTime? scheduledAt,
    double? priceAgreed,
    String? clientMessage,
    Service? service,
    BookingUser? client,
    BookingUser? provider,
    List<BookingMessage>? messages,
  }) {
    return Booking(
      id: id,
      serviceId: serviceId,
      clientId: clientId,
      providerId: providerId,
      status: status,
      scheduledAt: scheduledAt,
      priceAgreed: priceAgreed,
      clientMessage: clientMessage,
      createdAt: DateTime.now(),
      service: service ?? MockService.create(),
      client: client ?? MockBookingUser.create(),
      provider: provider ?? MockBookingUser.create(),
      messages: messages,
    );
  }
}

class MockBookingUser {
  static BookingUser create({
    String id = 'test-user-id',
    String name = 'Test User',
    UserProfile? profile,
  }) {
    return BookingUser(
      id: id,
      name: name,
      profile: profile,
    );
  }
}