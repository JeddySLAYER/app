#!/bin/bash

echo "========================================"
echo "   Marketplace Platform Launcher"
echo "========================================"
echo

echo "Starting development environment..."
echo

echo "[1/4] Starting Docker services (PostgreSQL, Redis, MinIO)..."
docker-compose up -d postgres redis minio

echo
echo "[2/4] Waiting for services to be ready..."
sleep 10

echo
echo "[3/4] Setting up database..."
cd backend-node
npm run prisma:migrate
npm run prisma:seed

echo
echo "[4/4] Starting backend server..."
npm run start:dev &

echo
echo "========================================"
echo "   Services Started Successfully!"
echo "========================================"
echo
echo "Backend API:     http://localhost:3000"
echo "API Docs:        http://localhost:3000/api/docs"
echo "MinIO Console:   http://localhost:9001"
echo
echo "To start the frontend web app:"
echo "  cd frontend-web"
echo "  npm install"
echo "  npm run dev"
echo
echo "To start the mobile app:"
echo "  cd frontend-mobile"
echo "  flutter pub get"
echo "  flutter run"
echo
echo "Press any key to continue..."
read -n 1

