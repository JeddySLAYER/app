-- Initialize database
CREATE DATABASE IF NOT EXISTS marketplace_db;
CREATE USER IF NOT EXISTS marketplace_user WITH PASSWORD 'marketplace_password';
GRANT ALL PRIVILEGES ON DATABASE marketplace_db TO marketplace_user;

