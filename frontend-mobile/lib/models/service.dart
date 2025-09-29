import 'package:freezed_annotation/freezed_annotation.dart';
import 'user.dart';

part 'service.freezed.dart';
part 'service.g.dart';

@freezed
class Service with _$Service {
  const factory Service({
    required String id,
    required String title,
    required String description,
    required String category,
    required double priceMin,
    required double priceMax,
    int? duration,
    List<String>? photos,
    @Default(true) bool isActive,
    required DateTime createdAt,
    required ServiceProvider provider,
  }) = _Service;

  factory Service.fromJson(Map<String, dynamic> json) => _$ServiceFromJson(json);
}

@freezed
class ServiceProvider with _$ServiceProvider {
  const factory ServiceProvider({
    required String id,
    required String name,
    UserProfile? profile,
  }) = _ServiceProvider;

  factory ServiceProvider.fromJson(Map<String, dynamic> json) => _$ServiceProviderFromJson(json);
}

