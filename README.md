# Marketplace Platform

A complete service marketplace platform with backend API, web frontend, and mobile app.

## 🏗️ Architecture

- **Backend**: Node.js + NestJS + TypeScript + Prisma + PostgreSQL + Redis + Socket.io
- **Frontend Web**: Next.js + React + TypeScript + TailwindCSS + Zustand
- **Frontend Mobile**: Flutter + Dart + Riverpod + Dio + Socket.io
- **Infrastructure**: Docker + Docker Compose + MinIO + Redis

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- Docker & Docker Compose
- Flutter 3.0+ (for mobile development)
- PostgreSQL 15+ (if not using Docker)

### 1. Backend Setup

```bash
cd backend-node

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Start services with Docker
docker-compose up -d postgres redis minio

# Run database migrations
npm run prisma:migrate

# Seed the database
npm run prisma:seed

# Start the backend
npm run start:dev
```

The backend API will be available at `http://localhost:3000`
API Documentation: `http://localhost:3000/api/docs`

### 2. Frontend Web Setup

```bash
cd frontend-web

# Install dependencies
npm install

# Start development server
npm run dev
```

The web app will be available at `http://localhost:3001`

### 3. Frontend Mobile Setup

```bash
cd frontend-mobile

# Install dependencies
flutter pub get

# Generate code
flutter packages pub run build_runner build

# Run on device/emulator
flutter run
```

## 📁 Project Structure

```
marketplace/
├── backend-node/           # NestJS API
│   ├── src/
│   │   ├── modules/        # Feature modules
│   │   ├── config/         # Configuration
│   │   └── common/         # Shared utilities
│   ├── prisma/            # Database schema & migrations
│   └── docker-compose.yml # Docker configuration
├── frontend-web/          # Next.js Web App
│   ├── src/
│   │   ├── app/           # App router pages
│   │   ├── components/    # React components
│   │   ├── lib/           # Utilities
│   │   └── store/         # State management
├── frontend-mobile/       # Flutter Mobile App
│   ├── lib/
│   │   ├── core/          # Core functionality
│   │   ├── features/      # Feature modules
│   │   └── shared/        # Shared components
└── README.md
```

## 🔧 Environment Variables

### Backend (.env)
```env
DATABASE_URL="postgresql://marketplace_user:marketplace_password@localhost:5432/marketplace_db"
JWT_SECRET="your-super-secret-jwt-key"
JWT_EXPIRES_IN="15m"
JWT_REFRESH_SECRET="your-super-secret-refresh-key"
JWT_REFRESH_EXPIRES_IN="7d"
REDIS_HOST="localhost"
REDIS_PORT="6379"
AWS_ACCESS_KEY_ID="minioadmin"
AWS_SECRET_ACCESS_KEY="minioadmin123"
AWS_S3_ENDPOINT="http://localhost:9000"
AWS_S3_BUCKET="marketplace-files"
```

### Frontend Web (.env.local)
```env
NEXT_PUBLIC_API_URL="http://localhost:3000/api/v1"
NEXT_PUBLIC_WS_URL="http://localhost:3000"
NEXT_PUBLIC_MAPBOX_TOKEN="your-mapbox-token"
```

## 🗄️ Database Schema

The platform uses PostgreSQL with the following main entities:

- **Users**: Clients, Providers, Admins
- **Services**: Service listings by providers
- **Bookings**: Service requests and appointments
- **Messages**: Real-time chat between users
- **Reviews**: Ratings and feedback
- **Transactions**: Payment records
- **Notifications**: In-app notifications

## 🔌 API Endpoints

### Authentication
- `POST /api/v1/auth/register` - User registration
- `POST /api/v1/auth/login` - User login
- `POST /api/v1/auth/refresh` - Refresh token
- `GET /api/v1/auth/me` - Get current user

### Services
- `GET /api/v1/services` - List services with filters
- `POST /api/v1/services` - Create service (Provider)
- `GET /api/v1/services/:id` - Get service details
- `PUT /api/v1/services/:id` - Update service (Provider)
- `DELETE /api/v1/services/:id` - Delete service (Provider)

### Bookings
- `POST /api/v1/bookings` - Create booking (Client)
- `GET /api/v1/bookings` - Get user bookings
- `PUT /api/v1/bookings/:id/accept` - Accept booking (Provider)
- `PUT /api/v1/bookings/:id/decline` - Decline booking (Provider)
- `PUT /api/v1/bookings/:id/complete` - Complete booking (Provider)

### Chat
- `GET /api/v1/bookings/:bookingId/messages` - Get messages
- `POST /api/v1/bookings/:bookingId/messages` - Send message
- WebSocket: Real-time messaging

### Payments
- `POST /api/v1/payments/initiate` - Initiate payment
- `POST /api/v1/payments/webhook` - Payment webhook
- `GET /api/v1/payments/transaction/:id` - Get transaction status

## 🎨 Design System

### Colors
- **Primary**: Red (#ef4444)
- **Secondary**: Slate (#64748b)
- **Success**: Green (#10b981)
- **Warning**: Amber (#f59e0b)
- **Error**: Red (#ef4444)

### Typography
- **Font**: Inter
- **Sizes**: 12px, 14px, 16px, 18px, 20px, 24px, 32px, 48px

## 🧪 Testing

### Backend
```bash
cd backend-node
npm run test
npm run test:e2e
```

### Frontend Web
```bash
cd frontend-web
npm run test
```

### Frontend Mobile
```bash
cd frontend-mobile
flutter test
```

## 🚀 Deployment

### Production Build

#### Backend
```bash
cd backend-node
docker-compose -f docker-compose.yml up -d
```

#### Frontend Web
```bash
cd frontend-web
npm run build
npm run start
```

#### Frontend Mobile
```bash
cd frontend-mobile
flutter build apk --release
flutter build ios --release
```

## 📱 Features

### Core Features
- ✅ User Authentication (Email/Password)
- ✅ Service Discovery & Search
- ✅ Booking Management
- ✅ Real-time Chat
- ✅ Payment Processing
- ✅ Review & Rating System
- ✅ Push Notifications
- ✅ File Upload
- ✅ Admin Dashboard

### User Roles
- **Client**: Browse services, make bookings, chat with providers
- **Provider**: Create services, manage bookings, communicate with clients
- **Admin**: Manage users, monitor platform, analytics

## 🔒 Security

- JWT Authentication
- Password Hashing (bcrypt)
- Input Validation
- Rate Limiting
- CORS Configuration
- File Upload Security
- SQL Injection Prevention

## 📊 Monitoring

- Health Checks
- Error Logging
- Performance Metrics
- Database Monitoring
- API Analytics

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support, email support@marketplace.com or create an issue in the repository.

---

**Built with ❤️ by the Marketplace Team**