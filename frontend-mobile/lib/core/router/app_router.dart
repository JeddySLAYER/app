import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../providers/auth_provider.dart';
import '../../features/auth/presentation/pages/login_page.dart';
import '../../features/auth/presentation/pages/register_page.dart';
import '../../features/onboarding/presentation/pages/onboarding_page.dart';
import '../../features/home/presentation/pages/home_page.dart';
import '../../features/services/presentation/pages/services_page.dart';
import '../../features/services/presentation/pages/service_detail_page.dart';
import '../../features/bookings/presentation/pages/bookings_page.dart';
import '../../features/bookings/presentation/pages/booking_detail_page.dart';
import '../../features/chat/presentation/pages/chat_page.dart';
import '../../features/profile/presentation/pages/profile_page.dart';
import '../../features/profile/presentation/pages/edit_profile_page.dart';
import '../../features/providers/presentation/pages/provider_dashboard_page.dart';
import '../../features/splash/presentation/pages/splash_page.dart';

final routerProvider = Provider<GoRouter>((ref) {
  final authState = ref.watch(authProvider);
  
  return GoRouter(
    initialLocation: '/splash',
    redirect: (context, state) {
      final isAuthenticated = authState.isAuthenticated;
      final isLoading = authState.isLoading;
      
      // Don't redirect if still loading
      if (isLoading) return null;
      
      // Redirect to login if not authenticated and not on auth pages
      if (!isAuthenticated && !state.location.startsWith('/auth') && state.location != '/splash') {
        return '/auth/login';
      }
      
      // Redirect to home if authenticated and on auth pages
      if (isAuthenticated && state.location.startsWith('/auth')) {
        return '/home';
      }
      
      return null;
    },
    routes: [
      // Splash
      GoRoute(
        path: '/splash',
        builder: (context, state) => const SplashPage(),
      ),
      
      // Auth Routes
      GoRoute(
        path: '/auth/login',
        builder: (context, state) => const LoginPage(),
      ),
      GoRoute(
        path: '/auth/register',
        builder: (context, state) => const RegisterPage(),
      ),
      
      // Onboarding
      GoRoute(
        path: '/onboarding',
        builder: (context, state) => const OnboardingPage(),
      ),
      
      // Main App Routes
      GoRoute(
        path: '/home',
        builder: (context, state) => const HomePage(),
        routes: [
          // Services
          GoRoute(
            path: 'services',
            builder: (context, state) => const ServicesPage(),
            routes: [
              GoRoute(
                path: 'detail/:id',
                builder: (context, state) {
                  final serviceId = state.pathParameters['id']!;
                  return ServiceDetailPage(serviceId: serviceId);
                },
              ),
            ],
          ),
          
          // Bookings
          GoRoute(
            path: 'bookings',
            builder: (context, state) => const BookingsPage(),
            routes: [
              GoRoute(
                path: 'detail/:id',
                builder: (context, state) {
                  final bookingId = state.pathParameters['id']!;
                  return BookingDetailPage(bookingId: bookingId);
                },
              ),
            ],
          ),
          
          // Chat
          GoRoute(
            path: 'chat/:bookingId',
            builder: (context, state) {
              final bookingId = state.pathParameters['bookingId']!;
              return ChatPage(bookingId: bookingId);
            },
          ),
          
          // Profile
          GoRoute(
            path: 'profile',
            builder: (context, state) => const ProfilePage(),
            routes: [
              GoRoute(
                path: 'edit',
                builder: (context, state) => const EditProfilePage(),
              ),
            ],
          ),
          
          // Provider Dashboard
          GoRoute(
            path: 'provider/dashboard',
            builder: (context, state) => const ProviderDashboardPage(),
          ),
        ],
      ),
    ],
  );
});

