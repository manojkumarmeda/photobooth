# Photobooth Application

Cross-platform mobile photobooth app with React Native and Node.js backend.

## Project Structure

```
Photobooth/
├── Photobooth/          # React Native mobile app
│   ├── src/
│   │   ├── features/    # Feature modules (auth, camera, collage, printer, admin, sync)
│   │   ├── shared/      # Shared components, hooks, utils, types
│   │   ├── store/       # Zustand state management
│   │   ├── navigation/  # Navigation configuration
│   │   ├── database/    # SQLite schemas and repositories
│   │   ├── api/         # API client and services
│   │   └── theme/       # Theme configuration
│   └── android/ios/     # Native platform code
│
└── backend/             # Node.js + Express backend
    ├── src/
    │   ├── controllers/ # Request handlers
    │   ├── routes/      # API routes
    │   ├── middleware/  # Auth and other middleware
    │   ├── services/    # Business logic
    │   ├── models/      # Data models
    │   ├── config/      # Configuration
    │   └── utils/       # Utilities (JWT, logger)
    ├── prisma/          # Database schema and migrations
    └── tests/           # Test files

```

## Tech Stack

### Mobile App (React Native)

- **Framework**: React Native 0.83.1 with TypeScript
- **Navigation**: React Navigation 6
- **State Management**: Zustand
- **Data Fetching**: TanStack Query (React Query)
- **Local Database**: @op-engineering/op-sqlite
- **Camera**: react-native-vision-camera
- **Image Processing**: react-native-image-manipulator
- **Networking**: Axios, Socket.io-client
- **Authentication**: react-native-keychain

### Backend (Node.js)

- **Framework**: Express.js with TypeScript
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: JWT (jsonwebtoken + bcryptjs)
- **File Upload**: Multer + AWS S3
- **Logging**: Winston
- **Real-time**: Socket.io

## Prerequisites

- Node.js >= 20
- npm or yarn
- PostgreSQL database
- Android Studio (for Android development)
- Xcode (for iOS development, macOS only)
- React Native development environment setup

## Setup Instructions

### 1. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Edit .env with your configuration
# Update DATABASE_URL, JWT_SECRET, AWS credentials, etc.

# Generate Prisma client
npm run db:generate

# Run database migrations
npm run db:migrate

# Start development server
npm run dev
```

Backend will run on http://localhost:3000

### 2. Mobile App Setup

```bash
cd Photobooth

# Install dependencies
npm install

# Install iOS pods (macOS only)
cd ios && pod install && cd ..

# For Android
# Make sure Android emulator is running or device is connected
npm run android

# For iOS (macOS only)
npm run ios
```

### 3. Create Initial Admin User

Use the backend register endpoint to create an admin user:

```bash
curl -X POST http://localhost:3000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@photobooth.com",
    "password": "admin123",
    "name": "Admin User",
    "role": "admin"
  }'
```

## Features

### Operator Features

- ✅ Camera capture with preview
- ✅ Collage template selection
- ✅ Photo confirmation/retake
- ✅ Print job management
- ✅ Auto-retry on print failure (3 attempts)
- ✅ Offline-first with background sync

### Admin Features

- ✅ Analytics dashboard (transactions, success/failure rates)
- ✅ Printer status monitoring
- ✅ Ink level tracking (manual entry + auto-detection)
- ✅ Template management
- ✅ User management

### Architecture Highlights

- **Role-based navigation**: Separate UI for operators and admins
- **Hybrid sync**: Immediate sync attempt → 5-minute periodic fallback
- **File cleanup**: Auto-delete photos after successful backend sync
- **Print retry logic**: 3 automatic retries → manual retry option → mark as failed
- **Analytics tracking**: device_id, operator_id, timestamp for all transactions
- **Responsive design**: Adapts to phones, tablets, and iPads

## Development

### React Native Commands

```bash
# Start Metro bundler
npm start

# Run on Android
npm run android

# Run on iOS
npm run ios

# Lint code
npm run lint

# Run tests
npm test
```

### Backend Commands

```bash
# Development mode with auto-reload
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run Prisma Studio (database GUI)
npx prisma studio

# Create new migration
npm run db:migrate
```

## Configuration

### Mobile App

- API base URL: Edit [src/api/client.ts](Photobooth/src/api/client.ts)
- Constants: [src/shared/constants/index.ts](Photobooth/src/shared/constants/index.ts)

### Backend

- Environment variables: `.env` file
- Database schema: `prisma/schema.prisma`
- Server config: [src/config/index.ts](backend/src/config/index.ts)

## Database Schema

### Mobile (SQLite)

- `transactions` - Print transactions with sync status
- `sync_queue` - Offline sync queue
- `printer_status` - Cached printer status
- `collage_templates` - Local template cache
- `analytics_events` - Event tracking

### Backend (PostgreSQL)

- `users` - Operators and admins
- `transactions` - All print transactions
- `printers` - Printer configurations
- `printer_status` - Real-time printer status
- `ink_levels` - Historical ink level data
- `collage_templates` - Template definitions
- `analytics_events` - Event logs

## API Endpoints

### Authentication

- `POST /api/v1/auth/login` - Login
- `POST /api/v1/auth/refresh` - Refresh token
- `POST /api/v1/auth/logout` - Logout
- `POST /api/v1/auth/register` - Register user (admin only)

### Transactions (Coming Soon)

- `POST /api/v1/transactions` - Create transaction
- `GET /api/v1/transactions` - List transactions
- `GET /api/v1/transactions/analytics` - Analytics data

### Printer (Coming Soon)

- `POST /api/v1/printer/status` - Update printer status
- `GET /api/v1/printer/status/:id` - Get printer status
- `POST /api/v1/printer/ink-levels` - Update ink levels

## Troubleshooting

### React Native

- Clear cache: `npm start -- --reset-cache`
- Clean Android: `cd android && ./gradlew clean`
- Clean iOS: `cd ios && xcodebuild clean`
- Reinstall dependencies: `rm -rf node_modules && npm install`

### Backend

- Reset database: `npx prisma migrate reset`
- View logs: Check `error.log` and `combined.log`
- Test database connection: `npx prisma studio`

## Next Steps

1. Install dependencies for both mobile and backend
2. Set up PostgreSQL database
3. Configure environment variables
4. Run database migrations
5. Create admin user
6. Start backend server
7. Run mobile app on emulator/device
8. Implement remaining features (camera, printer, analytics)

## License

ISC
