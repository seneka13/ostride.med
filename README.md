# Ostride - Tele-Health Platform

A mobile tele-health application built with React Native and Expo, featuring mock authentication and clean architecture. All data is served from local JSON files - no backend or database required.

## ✅ Mandatory Requirements Implemented

- **Expo**: Built with Expo (~54.0.31)
- **Expo Dev Build**: Configured and ready
- **TypeScript Models**: Doctor, Patient, Session (NoSQL-optimized - see DATABASE_DESIGN.md)
- **Shared Login Screen**: Mock credential validation with role-based routing
- **Doctor Flow**: Tab bar with Patients & Sessions tabs
- **Patient Flow**: Home screen with doctor info and sessions
- **Session Scheduling**: Automatic conflict resolution (day+1, day+2, etc.)
- **Clean Architecture**: Domain, Data, and Presentation layers separated

## Features

### Doctor Capabilities
- View list of assigned patients
- View patient details with medical history
- View upcoming sessions for each patient
- Schedule sessions with automatic conflict detection
- View all upcoming sessions across all patients (separate tab)
- Custom date/time picker for flexible scheduling

### Patient Capabilities
- View assigned doctor information
- View upcoming sessions

## Technology Stack

- **Framework**: Expo (~54.0.31) with React Native (0.81.5)
- **Dev Client**: Expo Dev Client (Development builds enabled)
- **Language**: TypeScript (5.9.2)
- **State Management**: Zustand
- **Data Persistence**: MMKV (encrypted storage for sessions and auth)
- **Navigation**: Expo Router (file-based routing)
- **Date Handling**: date-fns, @react-native-community/datetimepicker
- **Validation**: Custom validators with descriptive error messages
- **Error Handling**: Error boundaries and toast notifications
- **Package Manager**: Yarn

## Quick Start

### Option 1: Local Development Build (Recommended)

```bash
# Install dependencies
yarn install

# Prebuild native projects
npx expo prebuild

# Run on iOS
yarn run ios

# Run on Android
yarn run android

# Start dev server with Dev Client
yarn start
```

### Option 2: Using EAS Build (Cloud Builds)

```bash
# Install EAS CLI
npm install -g eas-cli

# Login to Expo
eas login

# Build development client for iOS
eas build --profile development --platform ios

# Build development client for Android
eas build --profile development --platform android

# After installing the dev client, start the dev server
yarn start
```

**That's it!** No backend setup, no database configuration, no external services required.

## Test Credentials

| Email | Password | Role | Profile |
|-------|----------|------|---------|
| doctor@test.com | password | Doctor | Dr. Sarah Johnson (Cardiology) |
| patient@test.com | password | Patient | John Smith |

Additional test accounts available in `src/data/mock/mockAuth.ts`.

## Architecture

### Clean Architecture Pattern

```
┌─────────────────────────────────┐
│   Presentation Layer (UI)       │
│   - React Native Screens        │
│   - expo-router Navigation      │
└───────────┬─────────────────────┘
            │
┌───────────▼─────────────────────┐
│   Domain Layer (Business)       │
│   - TypeScript Models           │
│   - Use Cases (Business Logic)  │
└───────────┬─────────────────────┘
            │
┌───────────▼─────────────────────┐
│   Data Layer                    │
│   - Zustand Stores (in-memory)  │
│   - Mock Data (JSON files)      │
│   - Mock Authentication         │
└─────────────────────────────────┘
```

### Project Structure

```
Ostride/
├── app/                            # Expo Router screens
│   ├── (auth)/login.tsx           # Login screen
│   ├── (doctor)/                  # Doctor flow
│   │   ├── patients.tsx           # Patients list
│   │   ├── sessions.tsx           # All sessions
│   │   └── patient-details/[id].tsx
│   └── (patient)/home.tsx         # Patient home
├── src/
│   ├── domain/                    # Business logic
│   │   ├── models/                # TypeScript models
│   │   │   ├── Doctor.ts
│   │   │   ├── Patient.ts
│   │   │   ├── Session.ts
│   │   │   └── User.ts
│   │   └── usecases/              # Business logic
│   │       ├── auth/
│   │       ├── session/
│   │       └── patient/
│   └── data/                      # Data layer
│       ├── stores/                # Zustand (in-memory)
│       │   ├── useAuthStore.ts
│       │   ├── useSessionStore.ts
│       │   └── usePatientStore.ts
│       └── mock/                  # Mock data
│           ├── doctors.json       # 3 doctors
│           ├── patients.json      # 7 patients
│           ├── sessions.json      # 6 sessions
│           ├── user-roles.json    # Email→role mapping
│           ├── mockAuth.ts        # Auth logic
│           └── mockData.ts        # JSON loader
└── DATABASE_DESIGN.md             # NoSQL schema documentation
```

## Data Models (NoSQL-Optimized)

Designed for **NoSQL databases** (Firestore/MongoDB) with denormalization for read performance.

### Doctor
```typescript
interface Doctor {
  id: string;
  name: string;
  email: string;
  specialty: string;
  patientIds: string[];  // Denormalized
  createdAt: Date;
  updatedAt: Date;
}
```

### Patient
```typescript
interface Patient {
  id: string;
  name: string;
  email: string;
  doctorId: string;      // Reference
  medicalHistory?: {
    conditions?: string[];
    allergies?: string[];
    medications?: string[];
  };
  createdAt: Date;
  updatedAt: Date;
}
```

### Session
```typescript
interface Session {
  id: string;
  patientId: string;
  doctorId: string;
  dateTime: Date;
  duration: number;      // Minutes
  location: string;
  status: 'scheduled' | 'completed' | 'cancelled' | 'in-progress';
  createdAt: Date;
  updatedAt: Date;
}
```

See [DATABASE_DESIGN.md](DATABASE_DESIGN.md) for detailed architecture.

## Key Algorithms

### Session Scheduling with Conflict Resolution

```typescript
// Find next available slot
let daysToAdd = 1;
while (hasConflict(sessions, doctorId, candidateDate)) {
  daysToAdd++;
  candidateDate = addDays(baseDate, daysToAdd);
}
```

**Features**:
- Default: Tomorrow at current time
- Conflict detection: Checks exact minute match
- Auto-resolution: Increments days until free
- Custom scheduling: Optional date/time picker
- Safety limit: 365 days maximum

## Mock Data

### How It Works

```
1. App starts → Load JSON files into Zustand stores
2. User logs in → Validate against mockAuth.ts
3. Load user profile from JSON based on email
4. All data in-memory (resets on app restart)
5. No HTTP calls, no database, no backend
```

### Files

- `doctors.json` - 3 doctors with specialties
- `patients.json` - 7 patients with medical history
- `sessions.json` - 6 pre-scheduled sessions
- `user-roles.json` - Email-to-role mapping
- `mockAuth.ts` - Credential validation logic

### Adding Test Users

Edit `src/data/mock/mockAuth.ts`:

```typescript
const MOCK_CREDENTIALS: { [email: string]: string } = {
  'newdoctor@clinic.com': 'password',
};
```

Then update `user-roles.json` and add profile to `doctors.json` or `patients.json`.

## Development

### Local Development with Dev Client

```bash
# Start dev server with Dev Client
yarn start

# Type check
npx tsc --noEmit

# Lint
yarn lint

# Clean rebuild
rm -rf ios android
npx expo prebuild
yarn run ios
```

### Building Development Clients

**Local Build:**
```bash
npx expo prebuild
yarn run ios    # or yarn run android
```

**Cloud Build (EAS):**
```bash
# Development build (for testing)
eas build --profile development --platform ios
eas build --profile development --platform android

# Preview build (for internal testing)
eas build --profile preview --platform ios
eas build --profile preview --platform android

# Production build
eas build --profile production --platform ios
eas build --profile production --platform android
```

### Why Expo Dev Client?

✅ **Supports custom native modules** (like react-native-mmkv)  
✅ **Faster development** - No need to rebuild for JS changes  
✅ **Better debugging** - Full React Native DevTools support  
✅ **OTA updates** - Update JS without rebuilding  
✅ **Flexible testing** - Test on real devices easily

## State Management & Persistence

**Zustand** stores with MMKV persistence:
- `useAuthStore` - Current user and auth state (persisted with encryption)
- `useSessionStore` - Sessions list and CRUD operations (persisted)
- `usePatientStore` - Doctors and patients data (persisted)
- `useThemeStore` - Theme preferences (light/dark mode)

**MMKV Storage** (encrypted):
- Auth sessions persist across hot reloads
- New sessions are saved to storage (not JSON files)
- Patients and doctors data persists
- All sensitive data is encrypted using expo-secure-store keys

**Initial Data**: Mock data from JSON files loads on first launch, then MMKV takes over for persistence.

## Migration Path to Production

The clean architecture makes it easy to upgrade:

1. **Authentication**: Swap `mockAuth.ts` → Real auth service (Firebase, Auth0)
2. **Data**: Swap JSON files → Real API/Firestore
3. **Persistence**: Add MMKV/AsyncStorage if needed
4. **Backend**: Connect to real backend API

Just update the data layer - domain and presentation layers stay the same!

## Troubleshooting

### iOS build fails
```bash
cd ios && pod install && cd ..
yarn run ios
```

### Data not showing
- Check console for JSON parsing errors
- Verify JSON files are valid
- Restart app to reload mock data

### Login fails
- Verify credentials in `mockAuth.ts`
- Check email exists in `user-roles.json`
- Check console for specific errors

## Optional Requirements Implemented

✅ **Data Persistence** - MMKV with encryption for all data  
✅ **Custom DateTime Picker** - Choose exact session time  
✅ **Dark Mode** - Full dark mode support with theme toggle  
✅ **Error Handling** - Error boundaries and toast notifications  
✅ **Data Validation** - Comprehensive input validation

## Optional Requirements Not Included

- ❌ Push notifications (1 hour before session)
- ❌ Role switching without logout
- ❌ Search/filtering in lists
- ❌ Mock backend panel

These can be added easily due to clean architecture!

## Why This Approach?

✅ **Zero setup** - Just clone and run  
✅ **No dependencies** - No backend, database, or external services  
✅ **Deterministic** - Same data every time  
✅ **Fast development** - Instant feedback  
✅ **Easy testing** - Predictable state  
✅ **Production-ready structure** - Easy to migrate to real services

Perfect for demonstrations, prototypes, and take-home assignments!

## License

Educational demonstration project.

---

**Built with ❤️ using Expo, TypeScript, and Clean Architecture principles.**
