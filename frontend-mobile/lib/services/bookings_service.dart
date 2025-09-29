import 'package:marketplace_mobile/lib/models/booking.dart';
import 'api_service.dart';

class BookingsService {
  final ApiService _apiService = ApiService();

  Future<List<Booking>> getBookings() async {
    final response = await _apiService.get('/api/v1/bookings');
    final List<dynamic> bookingsJson = response.data;
    return bookingsJson.map((json) => Booking.fromJson(json)).toList();
  }

  Future<Booking> getBooking(String id) async {
    final response = await _apiService.get('/api/v1/bookings/$id');
    return Booking.fromJson(response.data);
  }

  Future<Booking> createBooking({
    required String serviceId,
    String? clientMessage,
    DateTime? scheduledAt,
    double? priceProposition,
  }) async {
    final response = await _apiService.post('/api/v1/bookings', data: {
      'serviceId': serviceId,
      if (clientMessage != null) 'clientMessage': clientMessage,
      if (scheduledAt != null) 'scheduledAt': scheduledAt.toIso8601String(),
      if (priceProposition != null) 'priceProposition': priceProposition,
    });

    return Booking.fromJson(response.data);
  }

  Future<Booking> acceptBooking(String id) async {
    final response = await _apiService.put('/api/v1/bookings/$id/accept');
    return Booking.fromJson(response.data);
  }

  Future<Booking> declineBooking(String id) async {
    final response = await _apiService.put('/api/v1/bookings/$id/decline');
    return Booking.fromJson(response.data);
  }

  Future<Booking> completeBooking(String id) async {
    final response = await _apiService.put('/api/v1/bookings/$id/complete');
    return Booking.fromJson(response.data);
  }

  Future<List<BookingMessage>> getMessages(String bookingId) async {
    final response = await _apiService.get('/api/v1/bookings/$bookingId/messages');
    final List<dynamic> messagesJson = response.data;
    return messagesJson.map((json) => BookingMessage.fromJson(json)).toList();
  }

  Future<BookingMessage> sendMessage({
    required String bookingId,
    required String body,
    List<Map<String, dynamic>>? attachments,
  }) async {
    final response = await _apiService.post('/api/v1/bookings/$bookingId/messages', data: {
      'body': body,
      if (attachments != null) 'attachments': attachments,
    });

    return BookingMessage.fromJson(response.data);
  }
}

