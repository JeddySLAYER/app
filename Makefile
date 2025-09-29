# Marketplace Platform Makefile

.PHONY: help install dev build start stop clean test lint format

# Default target
help:
	@echo "Marketplace Platform Commands:"
	@echo ""
	@echo "  install     - Install all dependencies"
	@echo "  dev         - Start development environment"
	@echo "  build       - Build all services"
	@echo "  start       - Start production environment"
	@echo "  stop        - Stop all services"
	@echo "  clean       - Clean up containers and volumes"
	@echo "  test        - Run all tests"
	@echo "  lint        - Run linting on all services"
	@echo "  format      - Format code in all services"
	@echo "  db-migrate  - Run database migrations"
	@echo "  db-seed     - Seed the database"
	@echo "  logs        - Show logs for all services"

# Install dependencies
install:
	@echo "Installing backend dependencies..."
	cd backend-node && npm install
	@echo "Installing frontend-web dependencies..."
	cd frontend-web && npm install
	@echo "Installing frontend-mobile dependencies..."
	cd frontend-mobile && flutter pub get
	@echo "All dependencies installed!"

# Development environment
dev:
	@echo "Starting development environment..."
	docker-compose -f docker-compose.yml -f backend-node/docker-compose.override.yml up -d postgres redis minio
	@echo "Waiting for services to be ready..."
	sleep 10
	@echo "Starting backend in development mode..."
	cd backend-node && npm run start:dev &
	@echo "Starting frontend-web in development mode..."
	cd frontend-web && npm run dev &
	@echo "Development environment started!"
	@echo "Backend: http://localhost:3000"
	@echo "Frontend Web: http://localhost:3001"
	@echo "MinIO Console: http://localhost:9001"

# Build all services
build:
	@echo "Building backend..."
	cd backend-node && npm run build
	@echo "Building frontend-web..."
	cd frontend-web && npm run build
	@echo "Building frontend-mobile..."
	cd frontend-mobile && flutter build apk --release
	@echo "All services built!"

# Start production environment
start:
	@echo "Starting production environment..."
	docker-compose up -d
	@echo "Production environment started!"
	@echo "Backend: http://localhost:3000"
	@echo "Frontend Web: http://localhost:3001"
	@echo "MinIO Console: http://localhost:9001"

# Stop all services
stop:
	@echo "Stopping all services..."
	docker-compose down
	@echo "All services stopped!"

# Clean up
clean:
	@echo "Cleaning up containers and volumes..."
	docker-compose down -v
	docker system prune -f
	@echo "Cleanup completed!"

# Run tests
test:
	@echo "Running backend tests..."
	cd backend-node && npm run test
	@echo "Running frontend-web tests..."
	cd frontend-web && npm run test
	@echo "Running frontend-mobile tests..."
	cd frontend-mobile && flutter test
	@echo "All tests completed!"

# Run linting
lint:
	@echo "Linting backend..."
	cd backend-node && npm run lint
	@echo "Linting frontend-web..."
	cd frontend-web && npm run lint
	@echo "Linting frontend-mobile..."
	cd frontend-mobile && flutter analyze
	@echo "Linting completed!"

# Format code
format:
	@echo "Formatting backend..."
	cd backend-node && npm run format
	@echo "Formatting frontend-web..."
	cd frontend-web && npx prettier --write "src/**/*.{js,ts,jsx,tsx}"
	@echo "Formatting frontend-mobile..."
	cd frontend-mobile && dart format lib/
	@echo "Code formatting completed!"

# Database operations
db-migrate:
	@echo "Running database migrations..."
	cd backend-node && npm run prisma:migrate
	@echo "Database migrations completed!"

db-seed:
	@echo "Seeding database..."
	cd backend-node && npm run prisma:seed
	@echo "Database seeding completed!"

# Show logs
logs:
	@echo "Showing logs for all services..."
	docker-compose logs -f

# Quick setup for new developers
setup: install db-migrate db-seed
	@echo "Setup completed! Run 'make dev' to start development environment."

# Production deployment
deploy: build
	@echo "Deploying to production..."
	docker-compose up -d
	@echo "Production deployment completed!"

# Health check
health:
	@echo "Checking service health..."
	@curl -f http://localhost:3000/api/v1/health || echo "Backend not responding"
	@curl -f http://localhost:3001 || echo "Frontend not responding"
	@echo "Health check completed!"