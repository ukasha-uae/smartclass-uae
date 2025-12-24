# SmartClass UAE - Native Mobile App Setup Guide

## 📱 Overview

The **SmartClass UAE Mobile App** is built with:
- **React Native** (v0.73.2) - Native mobile development
- **Expo Router** (v3.4.0) - File-based routing for mobile
- **NativeWind** (v4.0.1) - Tailwind CSS for React Native
- **Zustand** - State management (shared with web)
- **TypeScript** - Type safety across the platform

---

## 🚀 Quick Start

### 1. **Prerequisites**
- Node.js 18+ installed
- iOS: macOS with Xcode 14+
- Android: Android Studio with SDK 33+
- Expo Go app on your phone (for testing)

### 2. **Installation**
```bash
# From workspace root
cd apps/mobile
npm install

# Install Expo CLI globally (if not installed)
npm install -g expo-cli
```

### 3. **Running the App**

#### **Option A: Expo Go (Recommended for Development)**
```bash
cd apps/mobile

# Start development server
npm start
# or
npx expo start

# Scan QR code with:
# - iOS: Camera app
# - Android: Expo Go app
```

#### **Option B: iOS Simulator**
```bash
cd apps/mobile
npm run ios
# or
npx expo start --ios
```

#### **Option C: Android Emulator**
```bash
cd apps/mobile
npm run android
# or
npx expo start --android
```

#### **Option D: Tunnel Mode (Network Issues)**
If you have firewall/network issues:
```bash
cd apps/mobile
npx expo start --tunnel
```

---

## 📂 Project Structure

```
apps/mobile/
├── app/                    # Expo Router file-based routing
│   ├── (tabs)/            # Tab-based navigation
│   │   ├── _layout.tsx    # Tab navigator config
│   │   ├── index.tsx      # Home/Dashboard screen
│   │   ├── arena.tsx      # Arena/Competition screen
│   │   ├── curriculum.tsx # Curriculum browser screen
│   │   ├── labs.tsx       # Virtual Labs screen
│   │   └── profile.tsx    # User Profile screen
│   └── _layout.tsx        # Root layout
├── assets/                # Images, fonts, icons
├── components/            # Reusable UI components
├── services/              # API & Firebase services
├── store/                 # Zustand stores (state)
├── utils/                 # Helper functions
├── app.json              # Expo configuration
├── babel.config.js       # Babel config for NativeWind
├── tailwind.config.js    # Tailwind CSS config
└── tsconfig.json         # TypeScript config
```

---

## 🎯 Current Implementation Status

### ✅ Completed
- ✅ Expo Router setup with tab navigation
- ✅ NativeWind (Tailwind) integration
- ✅ TypeScript configuration
- ✅ Basic screen structure (5 tabs)
- ✅ Shared type packages with web app

### 🚧 In Progress / To Be Implemented
- 🚧 Firebase integration (authentication, database)
- 🚧 Arena game UI for mobile
- 🚧 Curriculum content viewer
- 🚧 Virtual Labs AR integration
- 🚧 AI Teacher chat interface
- 🚧 Offline support
- 🚧 Push notifications
- 🚧 Real-time multiplayer synchronization

---

## 🔧 Configuration Files

### **app.json** (Expo Configuration)
Key settings:
- **Bundle ID**: `com.smartclass.uae`
- **App Name**: "SmartClass UAE"
- **Permissions**: Camera (AR Labs), Microphone (AI Teacher)
- **Orientation**: Portrait only
- **Platforms**: iOS & Android

### **babel.config.js** (NativeWind Support)
```javascript
module.exports = {
  presets: ['babel-preset-expo'],
  plugins: ['nativewind/babel']
};
```

### **tailwind.config.js** (Mobile Tailwind)
```javascript
module.exports = {
  content: ['./app/**/*.{js,jsx,ts,tsx}'],
  theme: { extend: {} },
  plugins: []
};
```

---

## 📱 Screen Breakdown

### 1. **Home Screen** (`app/(tabs)/index.tsx`)
**Purpose**: Dashboard with quick access to all features
- Recent activity feed
- Progress overview
- Quick actions (Start Quiz, Practice, etc.)
- Achievements showcase

### 2. **Arena Screen** (`app/(tabs)/arena.tsx`)
**Purpose**: Competitive gaming modes
- Bot practice (Cyber Scout, Neural Nexus, Quantum Mind)
- Real-time multiplayer matchmaking
- Leaderboard
- Rating system
- Quick match / Ranked match

### 3. **Curriculum Screen** (`app/(tabs)/curriculum.tsx`)
**Purpose**: Browse and study curriculum content
- Grade & subject selection
- Topic browser
- Lessons & videos
- Practice exercises
- Bookmarks & notes

### 4. **Labs Screen** (`app/(tabs)/labs.tsx`)
**Purpose**: Interactive virtual experiments
- AR-powered experiments (Camera access)
- 3D models & simulations
- Step-by-step lab guides
- Lab reports & results

### 5. **Profile Screen** (`app/(tabs)/profile.tsx`)
**Purpose**: User profile & settings
- User stats & achievements
- Learning analytics
- Settings (language, notifications)
- Account management

---

## 🔄 Shared Code with Web App

The mobile and web apps share:
- **Type definitions** (`packages/types/`)
- **Firebase config** (`packages/firebase/`)
- **Validation schemas** (Zod schemas)
- **Business logic** (some utilities)

This ensures consistency across platforms.

---

## 🎨 Styling with NativeWind

NativeWind brings Tailwind CSS to React Native:

```tsx
import { View, Text } from 'react-native';

export default function MyScreen() {
  return (
    <View className="flex-1 bg-cyan-50 p-4">
      <Text className="text-2xl font-bold text-slate-900">
        Hello SmartClass!
      </Text>
    </View>
  );
}
```

**Key differences from web**:
- Use `className` instead of `class`
- Not all Tailwind utilities work (no CSS Grid, limited transforms)
- Use React Native components (`View`, `Text`) not HTML tags

---

## 🔥 Firebase Integration (To Be Implemented)

### Authentication
```typescript
import { auth } from '@smartclass-uae/firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';

// Login flow
await signInWithEmailAndPassword(auth, email, password);
```

### Real-time Data
```typescript
import { db } from '@smartclass-uae/firebase';
import { onSnapshot, doc } from 'firebase/firestore';

// Listen to user profile changes
onSnapshot(doc(db, 'users', userId), (snapshot) => {
  const data = snapshot.data();
  // Update UI
});
```

---

## 📦 Key Dependencies

```json
{
  "expo": "~50.0.0",              // Expo SDK
  "expo-router": "~3.4.0",        // File-based routing
  "react-native": "0.73.2",       // React Native core
  "nativewind": "^4.0.1",         // Tailwind for RN
  "zustand": "^4.4.7",            // State management
  "socket.io-client": "^4.6.1",   // Real-time multiplayer
  "lottie-react-native": "6.5.1", // Animations
  "victory-native": "^36.9.2"     // Charts & graphs
}
```

---

## 🚀 Deployment

### **Development Build** (Recommended)
```bash
cd apps/mobile

# iOS
eas build --profile development --platform ios

# Android
eas build --profile development --platform android
```

### **Production Build**
```bash
# iOS (App Store)
eas build --profile production --platform ios
eas submit --platform ios

# Android (Play Store)
eas build --profile production --platform android
eas submit --platform android
```

---

## 🐛 Troubleshooting

### **"Expo command not found"**
```bash
npm install -g expo-cli
```

### **"Metro bundler error"**
```bash
cd apps/mobile
npx expo start --clear
```

### **"Can't connect to development server"**
- Use tunnel mode: `npx expo start --tunnel`
- Check firewall settings
- Ensure phone and computer are on same network

### **"React Native module not found"**
```bash
cd apps/mobile
rm -rf node_modules
npm install
```

---

## 📝 Next Steps

### Phase 1: Core Features (Current)
1. ✅ Setup navigation & screens
2. 🚧 Implement authentication UI
3. 🚧 Connect Firebase
4. 🚧 Build Arena game interface

### Phase 2: Content & Features
5. Implement curriculum viewer
6. Build virtual labs UI
7. Add AI Teacher chat
8. Create profile & stats pages

### Phase 3: Advanced Features
9. Real-time multiplayer
10. Push notifications
11. Offline support
12. AR lab experiments

### Phase 4: Polish & Launch
13. Performance optimization
14. Beta testing
15. App Store submission
16. Production release

---

## 🔗 Useful Links

- [Expo Documentation](https://docs.expo.dev/)
- [React Native Docs](https://reactnative.dev/)
- [NativeWind Guide](https://www.nativewind.dev/)
- [Expo Router Docs](https://docs.expo.dev/router/introduction/)
- [EAS Build Docs](https://docs.expo.dev/build/introduction/)

---

## 💡 Development Tips

1. **Use Expo Go** for rapid testing (scan QR code)
2. **Hot Reload** - Save files to see instant changes
3. **Console Logs** - Use `console.log()` for debugging
4. **Expo DevTools** - Press `m` in terminal for menu
5. **Simulator Shortcuts**:
   - Cmd+D (iOS) / Cmd+M (Android) - Debug menu
   - Cmd+R - Reload app

---

## 👥 Team Development

### Working on Mobile Features
```bash
# Pull latest changes
git pull origin main

# Navigate to mobile
cd apps/mobile

# Create feature branch
git checkout -b mobile/feature-name

# Make changes & test
npm start

# Commit & push
git add .
git commit -m "feat(mobile): add feature"
git push origin mobile/feature-name
```

---

## 📊 Performance Monitoring

Use Expo's built-in tools:
```bash
# Profile app performance
npx expo start --profile

# Check bundle size
npx expo export --dump-sourcemap
```

---

## ✨ Summary

The **SmartClass UAE Mobile App** provides a native mobile experience for students to:
- 🎮 Compete in Arena battles
- 📚 Study curriculum content
- 🔬 Conduct virtual lab experiments  
- 🤖 Chat with AI Teacher
- 📈 Track progress & achievements

The app is built on **Expo & React Native**, shares code with the **Next.js web app**, and uses **Firebase** for backend services.

**Current Status**: Setup complete, ready for feature implementation!

---

**Need Help?** 
- Check the [Expo Community Forums](https://forums.expo.dev/)
- Review the shared `packages/` for type definitions
- Test features in Expo Go before building

---

*Last Updated: December 24, 2025*
