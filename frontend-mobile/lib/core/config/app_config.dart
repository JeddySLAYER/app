class AppConfig {
  static const String appName = 'Marketplace';
  static const String appVersion = '1.0.0';
  
  // API Configuration
  static const String baseUrl = 'http://localhost:3000/api/v1';
  static const String wsUrl = 'http://localhost:3000';
  
  // API Endpoints
  static const String authEndpoint = '/auth';
  static const String usersEndpoint = '/users';
  static const String servicesEndpoint = '/services';
  static const String bookingsEndpoint = '/bookings';
  static const String chatEndpoint = '/chat';
  static const String paymentsEndpoint = '/payments';
  static const String reviewsEndpoint = '/reviews';
  static const String notificationsEndpoint = '/notifications';
  static const String uploadEndpoint = '/upload';
  
  // Storage Keys
  static const String userBox = 'user_box';
  static const String settingsBox = 'settings_box';
  static const String cacheBox = 'cache_box';
  
  // Theme
  static const String primaryColor = '#ef4444';
  static const String secondaryColor = '#64748b';
  
  // Animation Durations
  static const Duration shortAnimation = Duration(milliseconds: 200);
  static const Duration mediumAnimation = Duration(milliseconds: 300);
  static const Duration longAnimation = Duration(milliseconds: 500);
  
  // Pagination
  static const int defaultPageSize = 20;
  static const int maxPageSize = 100;
  
  // File Upload
  static const int maxImageSize = 5 * 1024 * 1024; // 5MB
  static const int maxFileSize = 10 * 1024 * 1024; // 10MB
  static const List<String> allowedImageTypes = ['jpg', 'jpeg', 'png', 'gif'];
  static const List<String> allowedFileTypes = ['pdf', 'doc', 'docx', 'txt'];
  
  // Maps
  static const String mapboxToken = 'YOUR_MAPBOX_TOKEN';
  static const double defaultZoom = 15.0;
  
  // Notifications
  static const String fcmTopicGeneral = 'general';
  static const String fcmTopicBookings = 'bookings';
  static const String fcmTopicPayments = 'payments';
}

