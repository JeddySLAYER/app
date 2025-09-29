import 'package:marketplace_mobile/lib/models/service.dart';
import 'api_service.dart';

class ServicesService {
  final ApiService _apiService = ApiService();

  Future<List<Service>> searchServices({
    String? query,
    String? category,
    double? lat,
    double? lng,
    double? radius,
    int page = 1,
    int perPage = 10,
  }) async {
    final response = await _apiService.get('/api/v1/services', queryParameters: {
      if (query != null) 'q': query,
      if (category != null) 'category': category,
      if (lat != null) 'lat': lat,
      if (lng != null) 'lng': lng,
      if (radius != null) 'radius': radius,
      'page': page,
      'perPage': perPage,
    });

    final List<dynamic> servicesJson = response.data['services'];
    return servicesJson.map((json) => Service.fromJson(json)).toList();
  }

  Future<Service> getService(String id) async {
    final response = await _apiService.get('/api/v1/services/$id');
    return Service.fromJson(response.data);
  }

  Future<List<Service>> getMyServices() async {
    final response = await _apiService.get('/api/v1/services/my-services');
    final List<dynamic> servicesJson = response.data;
    return servicesJson.map((json) => Service.fromJson(json)).toList();
  }

  Future<Service> createService({
    required String title,
    required String description,
    required String category,
    required double priceMin,
    required double priceMax,
    int? duration,
    List<String>? photos,
  }) async {
    final response = await _apiService.post('/api/v1/services', data: {
      'title': title,
      'description': description,
      'category': category,
      'priceMin': priceMin,
      'priceMax': priceMax,
      if (duration != null) 'duration': duration,
      if (photos != null) 'photos': photos,
    });

    return Service.fromJson(response.data);
  }

  Future<Service> updateService(String id, Map<String, dynamic> data) async {
    final response = await _apiService.patch('/api/v1/services/$id', data: data);
    return Service.fromJson(response.data);
  }

  Future<void> deleteService(String id) async {
    await _apiService.delete('/api/v1/services/$id');
  }

  Future<List<String>> getCategories() async {
    // This would typically come from a dedicated endpoint
    return [
      'Plumbing',
      'Electrical',
      'Cleaning',
      'Gardening',
      'Painting',
      'Carpentry',
      'HVAC',
      'Security',
      'IT Support',
      'Tutoring',
    ];
  }
}

