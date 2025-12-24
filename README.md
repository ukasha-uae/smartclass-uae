# SmartClass UAE - EdTech Platform

A production-ready, cross-platform educational app for UAE K-12 students supporting multiple curricula (MoE, UK, IB, American).

## 🏗️ Architecture

**Monorepo Structure** (Turborepo)
- `apps/mobile` - React Native + Expo native app (iOS/Android)
- `apps/web` - Next.js 14+ PWA with App Router
- `packages/ui` - Shared UI components (React Native + Web)
- `packages/types` - TypeScript types and Zod schemas
- `packages/firebase` - Firebase SDK and utilities
- `packages/config` - Shared configuration (ESLint, TypeScript, Tailwind)

## ✨ Key Features

### 1. Multi-Curriculum System
- **MoE** (Ministry of Education - Arabic/English)
- **UK** (Key Stages 1-4, GCSE, A-Level)
- **IB** (PYP, MYP, DP)
- **American** (Common Core, AP)

### 2. Arena Game
- Real-time multiplayer quizzes
- 1v1 Quick Match, 4v4 Team Battles
- Tournament mode with leaderboards
- ELO rating system

### 3. Virtual Labs
- **Science**: Physics, Chemistry, Biology simulations
- **Maths**: Interactive graphing, geometry, algebra
- Canvas/WebGL visualizations
- Save experiments and generate reports

### 4. AI Teacher
- Context-aware explanations
- Personalized learning paths
- Misconception detection
- Multilingual support (Arabic/English)

## 🚀 Tech Stack

**Frontend**
- React Native + Expo (Mobile)
- Next.js 14 App Router (PWA)
- TypeScript (strict mode)
- TailwindCSS + NativeWind
- Zustand (state management)

**Backend**
- Firebase (Auth, Firestore, Functions)
- Vercel (PWA hosting)
- Expo Application Services (builds)

**Key Libraries**
- React Native Reanimated
- Expo Router
- React Hook Form + Zod
- Victory Native (charts)
- Socket.io / Firebase Realtime (Arena)

## 📦 Getting Started

### Prerequisites
```bash
node >= 18.0.0
npm >= 9.0.0
```

### Installation

```bash
# Install dependencies
npm install

# Start development servers
npm run dev

# Build all apps
npm run build

# Run tests
npm run test

# Lint code
npm run lint
```

### Development

**Mobile App**
```bash
cd apps/mobile
npm run ios      # Start iOS simulator
npm run android  # Start Android emulator
npm run start    # Start Expo dev server
```

**Web App**
```bash
cd apps/web
npm run dev      # Start Next.js dev server (http://localhost:3000)
```

## 🌍 UAE-Specific Features

- **Bilingual**: RTL Arabic + LTR English
- **Prayer Times**: Integrated notifications
- **Local Content**: UAE landmarks and examples
- **Exam Prep**: EmSAT, TIMSS, PISA modules
- **Parent Portal**: Arabic/English reporting
- **Currency**: AED pricing

## 📱 Deployment

**Mobile (Expo EAS)**
```bash
cd apps/mobile
eas build --platform ios
eas build --platform android
eas submit
```

**Web (Vercel)**
```bash
cd apps/web
vercel --prod
```

## 📊 Success Metrics

**Technical**
- App loads in <2s on 4G
- 60 FPS animations
- <50ms Arena latency
- 99.9% uptime

**User Engagement**
- 70% daily active users
- Avg 25 min session time
- 40% Arena participation
- 4.5+ App Store rating

## 💰 Monetization

**Freemium Model**
- Free: MoE curriculum, 3 Arena games/day, basic labs
- Premium (99 AED/month): All curricula, unlimited Arena, advanced labs
- School Licensing: Bulk B2B accounts
- In-app Purchases: Customizations

## 📄 License

Proprietary - All rights reserved

## 🤝 Contributing

This is a private project for portfolio/job applications in UAE EdTech sector.
Target companies: GEMS Education, Alef Education, Noon Academy, Mubadala EdTech

## 📧 Contact

Built for UAE EdTech opportunities in Dubai
