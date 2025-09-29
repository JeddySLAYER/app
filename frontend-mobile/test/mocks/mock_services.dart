import 'package:mockito/mockito.dart';
import 'package:marketplace_mobile/lib/services/api_service.dart';
import 'package:marketplace_mobile/lib/services/auth_service.dart';
import 'package:marketplace_mobile/lib/services/services_service.dart';
import 'package:marketplace_mobile/lib/services/bookings_service.dart';

class MockApiService extends Mock implements ApiService {}
class MockAuthService extends Mock implements AuthService {}
class MockServicesService extends Mock implements ServicesService {}
class MockBookingsService extends Mock implements BookingsService {}

