# Photobooth Project - AI Coding Agent Instructions

## Project Overview

Cross-platform mobile photobooth application built with React Native CLI and Node.js backend. Users capture photos, create collages from templates, and print them with automatic retry logic. Admins monitor analytics, printer status, and ink levels through a role-based interface.

## Project Structure

```
Photobooth/
├── Photobooth/                    # React Native mobile app
│   ├── src/
│   │   ├── features/              # Feature modules
│   │   │   ├── auth/              # Authentication (Login, Profile)
│   │   │   ├── camera/            # Camera capture
│   │   │   ├── collage/           # Collage template selection & creation
│   │   │   ├── printer/           # Print queue & management
│   │   │   ├── admin/             # Admin dashboard (Analytics, Ink, Templates)
│   │   │   └── sync/              # Background sync service
│   │   ├── shared/                # Shared resources
│   │   │   ├── components/        # Reusable UI components
│   │   │   ├── hooks/             # Custom React hooks
│   │   │   ├── utils/             # Utility functions
│   │   │   ├── constants/         # App constants
│   │   │   └── types/             # TypeScript type definitions
│   │   ├── store/                 # Zustand state stores
│   │   │   └── authStore.ts       # Authentication state
│   │   ├── navigation/            # Navigation configuration
│   │   │   ├── RootNavigator.tsx  # Main navigator
│   │   │   ├── AuthNavigator.tsx  # Auth flow
│   │   │   ├── OperatorNavigator.tsx  # Operator role
│   │   │   └── AdminNavigator.tsx # Admin role
│   │   ├── database/              # SQLite database
│   │   │   ├── schema.sql         # Database schema
│   │   │   ├── index.ts           # DB initialization
│   │   │   └── repositories.ts    # Data access layer
│   │   ├── api/                   # API client
│   │   │   └── client.ts          # Axios instance with interceptors
│   │   ├── services/              # Business logic services
│   │   └── theme/                 # Theme configuration
│   └── App.tsx                    # App entry point
│
└── backend/                       # Node.js + Express backend
    ├── src/
    │   ├── controllers/           # Request handlers
    │   │   └── authController.ts  # Auth endpoints
    │   ├── routes/                # API routes
    │   │   └── auth.ts            # Auth routes
    │   ├── middleware/            # Middleware
    │   │   └── auth.ts            # JWT authentication
    │   ├── services/              # Business logic
    │   ├── models/                # Data models
    │   ├── config/                # Configuration
    │   │   └── index.ts           # Environment config
    │   └── utils/                 # Utilities
    │       ├── jwt.ts             # JWT utilities
    │       └── logger.ts          # Winston logger
    ├── prisma/
    │   └── schema.prisma          # Database schema
    └── src/index.ts               # Server entry point
```

## Development Workflows

### Setup

```bash
# Backend
cd backend
npm install
cp .env.example .env
npm run db:generate
npm run db:migrate
npm run dev

# Mobile
cd Photobooth
npm install
npm run android  # or npm run ios
```

### Build & Run

```bash
# Backend
npm run dev          # Development with hot reload
npm run build        # Build for production
npm start            # Run production build

# Mobile
npm start            # Start Metro bundler
npm run android      # Run on Android
npm run ios          # Run on iOS (macOS only)
```

### Testing

```bash
npm test             # Run tests
npm run lint         # Run linter
```

## Code Conventions

### Naming Patterns

- **Components**: PascalCase (e.g., `CameraScreen.tsx`, `PrintButton.tsx`)
- **Hooks**: camelCase with `use` prefix (e.g., `useResponsive`, `useCamera`)
- **Types/Interfaces**: PascalCase (e.g., `Transaction`, `CollageTemplate`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `API_BASE_URL`, `SYNC_INTERVAL`)
- **Files**: Match component/export name
- **Folders**: lowercase kebab-case for multi-word (e.g., `collage-editor`)

### Architecture Patterns

- **Feature-based structure**: Group by feature, not by file type
- **Repository pattern**: Database access through repositories
- **Service layer**: Business logic in services
- **Hooks for logic**: Extract reusable logic into custom hooks
- **State management**: Zustand for global state, local state for component-specific
- **Offline-first**: Save locally first, sync to backend
- **Role-based access**: Separate navigators and permissions for admin/operator

### File Organization

- Each feature has its own folder with screens, components, hooks, services
- Shared code lives in `src/shared`
- Types are centralized in `src/shared/types`
- Constants in `src/shared/constants`

## Key Dependencies

### Mobile App

- **React Native 0.83.1**: Core framework
- **React Navigation 6**: Navigation
- **Zustand**: State management
- **TanStack Query**: Data fetching and caching
- **@op-engineering/op-sqlite**: Local SQLite database
- **react-native-vision-camera**: Camera access
- **react-native-image-manipulator**: Image processing
- **react-native-keychain**: Secure token storage
- **Axios**: HTTP client
- **Socket.io-client**: Real-time updates

### Backend

- **Express.js**: Web framework
- **Prisma**: ORM for PostgreSQL
- **JWT**: Authentication (jsonwebtoken + bcryptjs)
- **Winston**: Logging
- **Multer**: File uploads
- **Socket.io**: Real-time server

## Integration Points

### Mobile ↔ Backend

- **Auth**: JWT tokens with refresh mechanism
- **API**: REST endpoints at `/api/v1/*`
- **Real-time**: Socket.io for printer status updates
- **File Upload**: Multipart form data to `/api/v1/upload`

### Mobile ↔ Local Database

- **SQLite**: Offline-first storage
- **Sync Queue**: Failed API calls queued for retry
- **File Storage**: Photos in DocumentDirectory, cleaned after sync

### Backend ↔ Database

- **PostgreSQL**: Primary data store
- **Prisma**: Type-safe ORM
- **Migrations**: Version-controlled schema changes

### External Services

- **AWS S3**: Photo and collage storage (optional)
- **Redis**: Job queue for background tasks (optional)

## Common Tasks

### Adding New Features

1. Create feature folder in `src/features/<feature-name>`
2. Add screen components in `screens/`
3. Add navigation to appropriate navigator
4. Create API endpoints in backend if needed
5. Add types to `src/shared/types/index.ts`
6. Update navigation type definitions

### Adding API Endpoints

1. Create controller in `backend/src/controllers/`
2. Add route in `backend/src/routes/`
3. Register route in `backend/src/index.ts`
4. Add authentication/authorization middleware if needed
5. Create corresponding API call in mobile app

### Database Changes

**Mobile (SQLite):**

- Update `src/database/schema.sql`
- Update repository in `src/database/repositories.ts`
- Increment app version to trigger migration

**Backend (PostgreSQL):**

- Update `prisma/schema.prisma`
- Run `npm run db:migrate`
- Generate Prisma client with `npm run db:generate`

### Debugging

- **React Native**: Use Reactotron or React Native Debugger
- **Backend**: Check `error.log` and `combined.log`
- **Database**: Use `npx prisma studio` for backend
- **Network**: Monitor requests in Chrome DevTools or Flipper

## Implementation Status

See [PROJECT_STATUS.md](../PROJECT_STATUS.md) for detailed implementation checklist.

**Completed:**

- ✅ Project initialization and folder structure
- ✅ Database schemas (SQLite + Prisma)
- ✅ Authentication system (JWT, Keychain)
- ✅ Role-based navigation
- ✅ API client with interceptors
- ✅ Basic screen placeholders

**Next Priorities:**

1. Camera capture and photo review
2. Collage template system
3. Printer integration (native modules)
4. Sync service implementation
5. Admin analytics dashboard

---

_Last Updated: January 23, 2026_
