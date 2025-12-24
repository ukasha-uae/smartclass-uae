# Deployment Guide - SmartClass UAE

## 🌐 Web App Deployment (Vercel)

### Prerequisites
- Vercel account
- GitHub repository (optional but recommended)

### Steps

1. **Install Vercel CLI**
```bash
npm install -g vercel
```

2. **Login to Vercel**
```bash
vercel login
```

3. **Deploy from Root**
```bash
# First deployment
vercel

# Production deployment
vercel --prod
```

4. **Configure Environment Variables**
   - Go to Vercel Dashboard
   - Project Settings > Environment Variables
   - Add all variables from `.env.example`

5. **Custom Domain (Optional)**
   - Go to Domains
   - Add: `smartclass.ae` or your domain
   - Configure DNS as instructed

### Automatic Deployment
- Connect GitHub repository
- Enable automatic deployments
- Every push to `main` = production deployment
- Every PR = preview deployment

## 📱 Mobile App Deployment (Expo EAS)

### Prerequisites
- Expo account
- Apple Developer account (iOS)
- Google Play Developer account (Android)

### iOS Deployment

1. **Configure EAS**
```bash
cd apps/mobile
eas build:configure
```

2. **Build for iOS**
```bash
# Development build
eas build --profile development --platform ios

# Production build
eas build --profile production --platform ios
```

3. **Submit to App Store**
```bash
eas submit --platform ios
```

4. **App Store Configuration**
   - Create app in App Store Connect
   - Fill in app information
   - Add screenshots (required sizes)
   - Set pricing (Free with IAP)
   - Submit for review

### Android Deployment

1. **Build for Android**
```bash
# Development build
eas build --profile development --platform android

# Production build (AAB)
eas build --profile production --platform android
```

2. **Submit to Google Play**
```bash
eas submit --platform android
```

3. **Google Play Console**
   - Create app in Play Console
   - Fill in store listing
   - Upload screenshots
   - Set content rating
   - Set pricing
   - Submit for review

## 🔥 Firebase Deployment

### Firestore Security Rules
```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login
firebase login

# Initialize
firebase init

# Deploy rules
firebase deploy --only firestore:rules
```

### Cloud Functions (Optional)
```bash
# Deploy functions
firebase deploy --only functions
```

## 🔧 Environment Configuration

### Production Environment Variables

**Web (.env.production)**
```bash
NEXT_PUBLIC_FIREBASE_API_KEY=prod_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=smartclass-uae.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=smartclass-uae
NEXT_PUBLIC_APP_URL=https://smartclass.ae
OPENAI_API_KEY=sk-prod-key
STRIPE_PUBLIC_KEY=pk_live_key
STRIPE_SECRET_KEY=sk_live_key
```

**Mobile (.env.production)**
```bash
EXPO_PUBLIC_FIREBASE_API_KEY=prod_key
EXPO_PUBLIC_API_URL=https://smartclass.ae/api
```

## 📊 Monitoring & Analytics

### Vercel Analytics
- Automatically enabled for Next.js
- View in Vercel Dashboard

### Firebase Analytics
```typescript
import { logEvent } from 'firebase/analytics';

logEvent(analytics, 'screen_view', {
  screen_name: 'home',
});
```

### Expo Analytics
```typescript
import * as Analytics from 'expo-firebase-analytics';

Analytics.logEvent('arena_match_started');
```

## 🚨 Error Tracking

### Sentry Setup (Recommended)

1. **Install**
```bash
npm install @sentry/nextjs @sentry/react-native
```

2. **Configure Web**
```javascript
// apps/web/sentry.client.config.js
import * as Sentry from '@sentry/nextjs';

Sentry.init({
  dsn: 'your-dsn',
  environment: process.env.NODE_ENV,
});
```

3. **Configure Mobile**
```javascript
// apps/mobile/app/_layout.tsx
import * as Sentry from '@sentry/react-native';

Sentry.init({
  dsn: 'your-dsn',
  enableInExpoDevelopment: false,
});
```

## 🔐 Security Checklist

- [ ] Environment variables secured
- [ ] Firebase security rules configured
- [ ] API keys restricted by domain/bundle ID
- [ ] HTTPS enforced
- [ ] Content Security Policy set
- [ ] Rate limiting implemented
- [ ] Input validation on all forms
- [ ] SQL injection prevention (Firestore is NoSQL)
- [ ] XSS protection enabled

## 📈 Performance Optimization

### Web
- [x] Image optimization (Next.js Image)
- [x] Code splitting (automatic)
- [x] PWA caching
- [ ] CDN for static assets
- [ ] Database query optimization
- [ ] Lazy loading components

### Mobile
- [x] Hermes engine enabled
- [x] Image optimization
- [ ] Bundle size optimization
- [ ] Lazy loading screens
- [ ] Memory leak prevention

## 🧪 Pre-Deployment Checklist

### Web App
- [ ] Build succeeds locally
- [ ] All tests passing
- [ ] TypeScript errors resolved
- [ ] Lighthouse score > 90
- [ ] PWA manifest configured
- [ ] Robots.txt configured
- [ ] Sitemap generated
- [ ] Social meta tags added

### Mobile App
- [ ] Build succeeds on EAS
- [ ] All tests passing
- [ ] No console warnings
- [ ] App icons generated (all sizes)
- [ ] Splash screen configured
- [ ] App permissions documented
- [ ] Privacy policy URL added
- [ ] Terms of service URL added

## 🔄 CI/CD Pipeline

### GitHub Actions (Recommended)

**Web Deployment**
```yaml
# .github/workflows/deploy-web.yml
name: Deploy Web
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm ci
      - run: npm run build
      - uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
```

**Mobile Build**
```yaml
# .github/workflows/eas-build.yml
name: EAS Build
on:
  push:
    branches: [main]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm ci
      - run: npx eas-cli build --platform all --non-interactive
```

## 📞 Support & Monitoring

### Uptime Monitoring
- Use: UptimeRobot, Pingdom, or Vercel monitoring
- Alert on downtime

### Performance Monitoring
- Vercel Analytics
- Firebase Performance Monitoring
- Google Analytics 4

### User Feedback
- In-app feedback form
- App Store/Play Store reviews
- Support email: support@smartclass.ae

## 🎯 Post-Deployment

1. **Test Production**
   - [ ] Registration/Login works
   - [ ] Arena matches can be started
   - [ ] Virtual labs load correctly
   - [ ] AI Teacher responds
   - [ ] Payments process (if enabled)

2. **Monitor First Week**
   - Check error rates
   - Monitor performance
   - Track user engagement
   - Review crash reports

3. **Iterate**
   - Collect user feedback
   - Fix critical bugs
   - Plan next features
   - Update documentation

## 📚 Resources

- [Vercel Deployment](https://vercel.com/docs)
- [EAS Build](https://docs.expo.dev/build/introduction/)
- [Firebase Hosting](https://firebase.google.com/docs/hosting)
- [App Store Guidelines](https://developer.apple.com/app-store/review/guidelines/)
- [Google Play Policies](https://play.google.com/about/developer-content-policy/)
