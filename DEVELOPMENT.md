# 🎓 SmartClass UAE - Development Guide

## 📋 Quick Start

### Prerequisites
```bash
node >= 18.0.0
npm >= 9.0.0
```

### Installation

1. **Clone and Install**
```bash
cd SmartClassUAE
npm install
```

2. **Setup Environment Variables**

Create `.env.local` in root and `apps/web/.env.local`:
```bash
cp .env.example .env.local
cp apps/web/.env.local.example apps/web/.env.local
```

Create `apps/mobile/.env`:
```bash
cp apps/mobile/.env.example apps/mobile/.env
```

Fill in your Firebase credentials and API keys.

3. **Start Development**

**All apps:**
```bash
npm run dev
```

**Mobile only:**
```bash
cd apps/mobile
npm run ios      # iOS simulator
npm run android  # Android emulator
npm start        # Expo dev server
```

**Web only:**
```bash
cd apps/web
npm run dev      # http://localhost:3000
```

## 🏗️ Project Structure

```
SmartClassUAE/
├── apps/
│   ├── mobile/              # React Native + Expo
│   │   ├── app/            # Expo Router (file-based routing)
│   │   │   ├── (tabs)/    # Tab navigation
│   │   │   ├── arena/     # Arena game screens
│   │   │   ├── labs/      # Virtual labs
│   │   │   └── auth/      # Authentication
│   │   ├── components/    # Mobile components
│   │   └── services/      # Mobile-specific services
│   │
│   └── web/                # Next.js 14 PWA
│       ├── src/
│       │   ├── app/       # App Router
│       │   ├── components/# Web components
│       │   └── lib/       # Utilities
│       └── public/        # Static assets
│
├── packages/
│   ├── types/             # Shared TypeScript types
│   │   ├── index.ts      # Core types & Zod schemas
│   │   ├── curriculum.ts # Curriculum configs
│   │   ├── arena.ts      # Arena game logic
│   │   ├── labs.ts       # Virtual labs
│   │   └── ai-teacher.ts # AI service
│   │
│   └── firebase/          # Firebase SDK
│       ├── index.ts      # Firebase initialization
│       └── firestore.ts  # Database operations
│
├── package.json           # Root package (Turborepo)
├── turbo.json            # Turbo configuration
└── README.md
```

## 🔥 Firebase Setup

1. **Create Firebase Project**
   - Go to [Firebase Console](https://console.firebase.google.com)
   - Create new project: "SmartClass UAE"
   - Enable Google Analytics (optional)

2. **Enable Authentication**
   - Go to Authentication > Sign-in method
   - Enable: Email/Password, Google

3. **Create Firestore Database**
   - Go to Firestore Database
   - Create database in production mode
   - Choose region: `europe-west1` (closest to UAE)

4. **Setup Storage**
   - Go to Storage
   - Get started with default rules

5. **Get Configuration**
   - Project Settings > Your apps
   - Add web app and iOS/Android apps
   - Copy config to `.env` files

## 📱 Expo Setup

1. **Install Expo CLI**
```bash
npm install -g eas-cli
```

2. **Login to Expo**
```bash
eas login
```

3. **Configure EAS Build**
```bash
cd apps/mobile
eas build:configure
```

4. **Create Development Build**
```bash
eas build --profile development --platform ios
eas build --profile development --platform android
```

## 🎮 Key Features Implementation Status

### ✅ Completed
- [x] Monorepo structure with Turborepo
- [x] Mobile app (Expo + TypeScript)
- [x] Web PWA (Next.js 14)
- [x] Shared type definitions
- [x] Firebase configuration
- [x] Curriculum system structure
- [x] Arena game foundation
- [x] Virtual labs structure
- [x] AI Teacher service foundation

### 🚧 In Progress
- [ ] Firebase Auth implementation
- [ ] Firestore data seeding
- [ ] Arena matchmaking service
- [ ] WebSocket/Realtime database for Arena
- [ ] OpenAI integration for AI Teacher

### 📅 Planned
- [ ] Virtual labs interactive components
- [ ] Payment integration (Stripe)
- [ ] Parent portal
- [ ] Push notifications
- [ ] Offline mode
- [ ] Analytics dashboard

## 🧪 Testing

### Unit Tests
```bash
npm run test
```

### E2E Tests (Web)
```bash
cd apps/web
npm run test:e2e
```

### Mobile Tests
```bash
cd apps/mobile
npm run test
```

## 🚀 Deployment

### Web (Vercel)
```bash
cd apps/web
vercel --prod
```

### Mobile (EAS)
```bash
cd apps/mobile

# iOS
eas build --platform ios --profile production
eas submit --platform ios

# Android
eas build --platform android --profile production
eas submit --platform android
```

## 📊 Available Scripts

### Root Level
```bash
npm run dev          # Start all apps in development
npm run build        # Build all apps
npm run lint         # Lint all code
npm run format       # Format with Prettier
npm run type-check   # TypeScript type checking
npm run clean        # Clean all build artifacts
```

### Mobile App
```bash
npm run start        # Start Expo dev server
npm run ios          # Start iOS simulator
npm run android      # Start Android emulator
npm run web          # Start web version
npm run lint         # Lint mobile code
npm run type-check   # TypeScript checking
```

### Web App
```bash
npm run dev          # Start Next.js dev server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Lint web code
npm run type-check   # TypeScript checking
```

## 🎨 UI Components

### Mobile (NativeWind)
```tsx
import { View, Text } from 'react-native';

export default function Component() {
  return (
    <View className="flex-1 bg-primary-500 p-4">
      <Text className="text-white text-xl font-bold">
        Hello SmartClass!
      </Text>
    </View>
  );
}
```

### Web (Tailwind CSS)
```tsx
export default function Component() {
  return (
    <div className="flex-1 bg-primary-500 p-4">
      <h1 className="text-white text-xl font-bold">
        Hello SmartClass!
      </h1>
    </div>
  );
}
```

## 🌍 Localization

Using i18next for bilingual support (Arabic/English):

```tsx
import { useTranslation } from 'react-i18next';

export default function Component() {
  const { t, i18n } = useTranslation();
  
  return (
    <div>
      <h1>{t('welcome')}</h1>
      <button onClick={() => i18n.changeLanguage('ar')}>
        العربية
      </button>
    </div>
  );
}
```

## 🔧 Troubleshooting

### Clear Cache
```bash
# Mobile
cd apps/mobile
npx expo start -c

# Web
cd apps/web
rm -rf .next
npm run dev
```

### Turbo Cache Issues
```bash
npm run clean
rm -rf node_modules
npm install
```

### TypeScript Errors
```bash
npm run type-check
```

## 📚 Resources

- [Expo Documentation](https://docs.expo.dev)
- [Next.js Documentation](https://nextjs.org/docs)
- [Firebase Documentation](https://firebase.google.com/docs)
- [Turborepo Documentation](https://turbo.build/repo/docs)
- [TailwindCSS](https://tailwindcss.com/docs)
- [NativeWind](https://www.nativewind.dev/)

## 🤝 Contributing

This is a portfolio project. For questions or collaboration:
- Focus: UAE EdTech sector
- Target: GEMS Education, Alef Education, Noon Academy

## 📄 License

Proprietary - All rights reserved
