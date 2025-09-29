import 'package:freezed_annotation/freezed_annotation.dart';
import 'user.dart';
import 'service.dart';

part 'booking.freezed.dart';
part 'booking.g.dart';

@freezed
class Booking with _$Booking {
  const factory Booking({
    required String id,
    required String serviceId,
    required String clientId,
    required String providerId,
    required BookingStatus status,
    DateTime? scheduledAt,
    double? priceAgreed,
    String? clientMessage,
    required DateTime createdAt,
    required Service service,
    required BookingUser client,
    required BookingUser provider,
    List<BookingMessage>? messages,
  }) = _Booking;

  factory Booking.fromJson(Map<String, dynamic> json) => _$BookingFromJson(json);
}

@freezed
class BookingUser with _$BookingUser {
  const factory BookingUser({
    required String id,
    required String name,
    UserProfile? profile,
  }) = _BookingUser;

  factory BookingUser.fromJson(Map<String, dynamic> json) => _$BookingUserFromJson(json);
}

@freezed
class BookingMessage with _$BookingMessage {
  const factory BookingMessage({
    required String id,
    required String bookingId,
    required String senderId,
    required String receiverId,
    required MessageType type,
    String? body,
    List<MessageAttachment>? attachments,
    DateTime? readAt,
    required DateTime createdAt,
    required MessageSender sender,
  }) = _BookingMessage;

  factory BookingMessage.fromJson(Map<String, dynamic> json) => _$BookingMessageFromJson(json);
}

@freezed
class MessageAttachment with _$MessageAttachment {
  const factory MessageAttachment({
    required String url,
    required String filename,
    required int size,
  }) = _MessageAttachment;

  factory MessageAttachment.fromJson(Map<String, dynamic> json) => _$MessageAttachmentFromJson(json);
}

@freezed
class MessageSender with _$MessageSender {
  const factory MessageSender({
    required String id,
    required String name,
  }) = _MessageSender;

  factory MessageSender.fromJson(Map<String, dynamic> json) => _$MessageSenderFromJson(json);
}

enum BookingStatus {
  @JsonValue('REQUESTED')
  requested,
  @JsonValue('ACCEPTED')
  accepted,
  @JsonValue('DECLINED')
  declined,
  @JsonValue('IN_PROGRESS')
  inProgress,
  @JsonValue('COMPLETED')
  completed,
  @JsonValue('CANCELLED')
  cancelled,
}

enum MessageType {
  @JsonValue('TEXT')
  text,
  @JsonValue('IMAGE')
  image,
  @JsonValue('FILE')
  file,
}

