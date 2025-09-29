# 🚀 Marketplace Backend API

Backend API pour la plateforme Marketplace développé avec NestJS, Prisma, PostgreSQL et Redis.

## 🛠️ Stack Technique

- **Framework**: NestJS (Node.js + TypeScript)
- **Base de données**: PostgreSQL avec Prisma ORM
- **Cache**: Redis
- **WebSocket**: Socket.io pour le chat temps réel
- **Stockage**: MinIO (S3-compatible)
- **Authentification**: JWT + Refresh tokens
- **Documentation**: OpenAPI/Swagger

## 🚀 Démarrage Rapide

### Prérequis

- Node.js 18+
- PostgreSQL 15+
- Redis 7+
- Docker & Docker Compose (recommandé)

### Installation

1. **Cloner le projet**
```bash
git clone <repository-url>
cd backend-node
```

2. **Installer les dépendances**
```bash
npm install
```

3. **Configurer l'environnement**
```bash
cp env.example .env
# Éditer .env avec vos configurations
```

4. **Démarrer les services avec Docker**
```bash
docker-compose up -d postgres redis minio
```

5. **Configurer la base de données**
```bash
# Générer le client Prisma
npm run prisma:generate

# Exécuter les migrations
npm run prisma:migrate

# Seeder la base de données
npm run prisma:seed
```

6. **Démarrer l'API**
```bash
# Développement
npm run start:dev

# Production
npm run build
npm run start:prod
```

## 📡 API Endpoints

### Authentification
- `POST /api/v1/auth/register` - Inscription
- `POST /api/v1/auth/login` - Connexion
- `POST /api/v1/auth/refresh` - Rafraîchir token
- `GET /api/v1/auth/me` - Profil utilisateur

### Services
- `GET /api/v1/services` - Rechercher services
- `POST /api/v1/services` - Créer service (Provider)
- `GET /api/v1/services/:id` - Détails service
- `PATCH /api/v1/services/:id` - Modifier service
- `DELETE /api/v1/services/:id` - Supprimer service

### Réservations
- `GET /api/v1/bookings` - Mes réservations
- `POST /api/v1/bookings` - Créer réservation
- `GET /api/v1/bookings/:id` - Détails réservation
- `PUT /api/v1/bookings/:id/accept` - Accepter (Provider)
- `PUT /api/v1/bookings/:id/decline` - Refuser (Provider)
- `PUT /api/v1/bookings/:id/complete` - Terminer (Provider)

### Chat
- `GET /api/v1/bookings/:id/messages` - Messages
- `POST /api/v1/bookings/:id/messages` - Envoyer message
- WebSocket: `join_booking_room`, `send_message`, `typing`

### Paiements
- `POST /api/v1/payments/initiate` - Initier paiement
- `POST /api/v1/payments/webhook` - Webhook paiement
- `GET /api/v1/payments/transaction/:id` - Statut transaction

### Administration
- `GET /api/v1/admin/users` - Liste utilisateurs
- `PUT /api/v1/admin/users/:id/ban` - Bannir utilisateur
- `GET /api/v1/admin/stats` - Statistiques

## 🔧 Configuration

### Variables d'environnement

```env
# Database
DATABASE_URL="postgresql://postgres:password@localhost:5432/marketplace_db?schema=public"

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=

# JWT
JWT_SECRET=your-super-secret-jwt-key-here
JWT_EXPIRES_IN=15m
JWT_REFRESH_SECRET=your-super-secret-refresh-key-here
JWT_REFRESH_EXPIRES_IN=7d

# Server
PORT=3000
NODE_ENV=development

# File Storage (S3/MinIO)
AWS_ACCESS_KEY_ID=minioadmin
AWS_SECRET_ACCESS_KEY=minioadmin
AWS_REGION=us-east-1
AWS_S3_BUCKET=marketplace-files
AWS_S3_ENDPOINT=http://localhost:9000

# Email (SMTP)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password

# SMS (Twilio)
TWILIO_ACCOUNT_SID=your-twilio-account-sid
TWILIO_AUTH_TOKEN=your-twilio-auth-token
TWILIO_PHONE_NUMBER=+1234567890

# Payment Providers
PAYMENT_WEBHOOK_SECRET=your-payment-webhook-secret

# AI Service (Future)
AI_SERVICE_URL=http://localhost:8000
AI_SERVICE_API_KEY=your-ai-service-key

# Rate Limiting
RATE_LIMIT_TTL=60
RATE_LIMIT_LIMIT=100

# CORS
CORS_ORIGIN=http://localhost:3001,http://localhost:3000
```

## 🗄️ Base de Données

### Modèle de données

```sql
-- Utilisateurs
User { id, email, password, role, name, phone, isActive, createdAt }

-- Profils
Profile { id, userId, bio, avatarUrl, location, verified, skills }

-- Services
Service { id, providerId, title, description, category, priceMin, priceMax, duration, photos, isActive, createdAt }

-- Réservations
Booking { id, serviceId, clientId, providerId, status, scheduledAt, priceAgreed, clientMessage, createdAt }

-- Messages
Message { id, bookingId, senderId, receiverId, type, body, attachments, readAt, createdAt }

-- Avis
Review { id, bookingId, reviewerId, providerId, rating, comment, createdAt }

-- Transactions
Transaction { id, bookingId, amount, status, providerFee, platformFee, externalRef, createdAt }
```

### Migrations

```bash
# Créer une nouvelle migration
npm run prisma:migrate dev --name migration_name

# Appliquer les migrations
npm run prisma:migrate deploy

# Réinitialiser la base de données
npm run prisma:migrate reset
```

## 🧪 Tests

```bash
# Tests unitaires
npm test

# Tests avec couverture
npm run test:cov

# Tests e2e
npm run test:e2e

# Tests en mode watch
npm run test:watch
```

## 📚 Documentation API

### Swagger UI
Une fois l'API démarrée, accédez à la documentation interactive :
- **URL**: http://localhost:3000/api/docs
- **OpenAPI Spec**: http://localhost:3000/api/docs-json

### Postman Collection
Importez la collection Postman depuis `postman_collection.json` pour tester l'API.

## 🔒 Sécurité

- **JWT** avec refresh tokens
- **Rate limiting** par IP et utilisateur
- **CORS** configuré strictement
- **Validation** des données d'entrée
- **Hachage** des mots de passe (bcrypt)
- **HTTPS** en production
- **Audit logs** pour les actions admin

## 🚀 Déploiement

### Docker

```bash
# Build de l'image
docker build -t marketplace-backend .

# Run du container
docker run -p 3000:3000 --env-file .env marketplace-backend
```

### Docker Compose

```bash
# Démarrer tous les services
docker-compose up -d

# Voir les logs
docker-compose logs -f

# Arrêter les services
docker-compose down
```

## 📊 Monitoring

### Health Check
- **Endpoint**: `GET /healthz`
- **Réponse**: `{ "status": "ok", "timestamp": "2024-01-01T00:00:00Z" }`

### Logs
Les logs sont structurés en JSON avec les niveaux :
- `error`: Erreurs critiques
- `warn`: Avertissements
- `info`: Informations générales
- `debug`: Informations de débogage

## 🔄 WebSocket Events

### Client → Server
- `join_booking_room`: Rejoindre une room de chat
- `send_message`: Envoyer un message
- `typing`: Indicateur de frappe
- `mark_as_read`: Marquer comme lu

### Server → Client
- `new_message`: Nouveau message reçu
- `typing`: Indicateur de frappe d'un autre utilisateur
- `messages_read`: Messages marqués comme lus
- `error`: Erreur de connexion

## 🛠️ Développement

### Structure du projet

```
src/
├── modules/           # Modules métier
│   ├── auth/         # Authentification
│   ├── users/        # Gestion utilisateurs
│   ├── services/     # Services marketplace
│   ├── bookings/     # Réservations
│   ├── chat/         # Chat temps réel
│   ├── payments/    # Paiements
│   └── admin/        # Administration
├── common/           # Utilitaires partagés
│   ├── guards/       # Guards d'authentification
│   ├── decorators/   # Décorateurs personnalisés
│   ├── filters/      # Filtres d'exception
│   └── interceptors/ # Intercepteurs
└── config/           # Configuration
    ├── prisma.service.ts
    └── redis.service.ts
```

### Commandes utiles

```bash
# Générer le client Prisma
npm run prisma:generate

# Créer une migration
npm run prisma:migrate dev --name add_new_field

# Seeder la base de données
npm run prisma:seed

# Ouvrir Prisma Studio
npm run prisma:studio

# Linter
npm run lint

# Formatter
npm run format

# Build
npm run build
```

## 🤝 Contribution

1. Fork le projet
2. Créer une branche feature (`git checkout -b feature/AmazingFeature`)
3. Commit les changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 📝 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 🆘 Support

Pour toute question ou problème :
- Créer une issue sur GitHub
- Consulter la documentation API : http://localhost:3000/api/docs
- Vérifier les logs : `docker-compose logs backend`

---

**Développé avec ❤️ par l'équipe Marketplace**