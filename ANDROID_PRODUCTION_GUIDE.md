# Android Production Deployment Guide

**Last Updated:** February 12, 2026  
**Platform:** Android (Google Play Store)  
**Framework:** Expo React Native 54.0.33  
**Build Tool:** EAS Build  

---

## 📋 Pre-Launch Checklist

### Phase 1: Local Setup (30 minutes)

- [ ] Install Node.js 18+ and npm 8+
- [ ] Install Expo CLI: `npm install -g eas-cli`
- [ ] Clone repository
- [ ] Run `npm install` to get all dependencies
- [ ] Create `.env.production` file (from `.env.example`)

### Phase 2: Configuration (1 hour)

- [ ] **Firebase Setup**
  - [ ] Create Firebase project at console.firebase.google.com
  - [ ] Get Firebase credentials
  - [ ] Add to `.env.production`:
    ```
    EXPO_PUBLIC_FIREBASE_API_KEY=xxx
    EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=xxx
    EXPO_PUBLIC_FIREBASE_PROJECT_ID=xxx
    EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=xxx
    EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=xxx
    EXPO_PUBLIC_FIREBASE_APP_ID=xxx
    ```

- [ ] **Backend API Setup**
  - [ ] Point production API endpoint to your backend
  - [ ] Add to `.env.production`:
    ```
    EXPO_PUBLIC_API_BASE_URL=https://api.yourdomain.com
    ```

- [ ] **App Configuration**
  - [ ] Update `app.json`:
    - [ ] Change `android.package` to your package name (e.g., `com.company.appname`)
    - [ ] Update `name` and `slug` if needed
    - [ ] Set `version` to 1.0.0 (or appropriate version)

- [ ] **Update eas.json**
  - [ ] Set correct API endpoint in production env
  - [ ] Update package name if different

### Phase 3: EAS Setup (30 minutes)

- [ ] Create EAS account: `eas login`
- [ ] Initialize EAS project: `eas project:create --platform android`
- [ ] Update `app.json` with your EAS `projectId`
- [ ] Test local build: `eas build --platform android --profile preview`

### Phase 4: Firebase Configuration (1 hour)

- [ ] Create `google-services.json` from Firebase console
- [ ] (Optional) Add SHA-1 fingerprints for release signing
- [ ] Enable authentication methods needed (Email/Password, Anonymous)
- [ ] Set up Firestore/Realtime Database if using

### Phase 5: Play Store Setup (1-2 hours)

- [ ] Create Google Play Developer account if not exists ($25 one-time fee)
- [ ] Create new app in Play Console
- [ ] Set app name, description, category
- [ ] Upload app icon and screenshots
- [ ] Write app description (100-4000 characters)
- [ ] Add privacy policy URL
- [ ] Add support email
- [ ] Set target audience (age)
- [ ] Complete content rating questionnaire
- [ ] Review and acceptance of policies

---

## 🔐 Security Checklist

### Secrets Management

```bash
# NEVER commit these files:
.env
.env.local
.env.production  # Keep locally only!
google-services.json  # Store securely
android-release-keystore.jks  # Keep securely
```

### Environment Variables

✅ **DO:**
- Use `.env.production` for all secrets
- Keep production values offline
- Rotate Firebase keys regularly
- Use different keys for staging/production

❌ **DON'T:**
- Hardcode API keys in code
- Commit `.env.production` to Git
- Share Firebase credentials
- Use development keys in production

### API Security

- [ ] All API calls use HTTPS
- [ ] API endpoints validate requests
- [ ] Rate limiting enabled on backend
- [ ] CORS properly configured
- [ ] Input validation on both sides

---

## 🏗️ Build Instructions

### 1. Prepare Environment

```bash
# Install latest dependencies
npm install

# Create .env.production with real values
cp .env.example .env.production
# Edit .env.production with your Firebase and API config
```

### 2. Local Testing (Optional)

```bash
# Test on Android emulator
npm run android

# Or with EAS Build preview
eas build --platform android --profile preview
```

### 3. Production Build

```bash
# Build for Play Store (generates AAB)
npm run eas-build-android

# Or with full profile
eas build --platform android --profile production
```

### 4. Monitor Build

- Check status: `eas build --platform android --status`
- View logs: `eas build --platform android --logs <BUILD_ID>`

### 5. Download AAB

- Download from EAS dashboard
- Verify file integrity
- Note build ID for records

---

## 📱 Play Store Submission

### Step 1: Upload Build

1. Go to Play Console > Your App > Release > Production
2. Click "Create new release"
3. Upload the AAB file from EAS Build
4. Review app details:
   - [ ] App name correct
   - [ ] Description complete
   - [ ] Screenshots uploaded
   - [ ] Icon correct
   - [ ] Privacy policy URL valid

### Step 2: Review Content

- [ ] Content rating filled
- [ ] Target audience set
- [ ] Permissions justified:
  - [ ] Internet (Avatar generation, authentication)
  - [ ] Note: No camera, microphone, location, etc. (unless added)

### Step 3: Create Release Notes

Template:
```
Version 1.0.0

🎉 Initial Launch
- Avatar customization system
- Multi-platform authentication
- Offline support
- Performance optimized
```

### Step 4: Submit for Review

- [ ] Click "Save & continue"
- [ ] Review all sections
- [ ] Click "Submit for review"
- [ ] Review usually takes 24-48 hours

---

## 🚀 Post-Launch

### Monitoring

- [ ] Set up Firebase Analytics
- [ ] Monitor crash reports in Firebase
- [ ] Track user engagement
- [ ] Monitor API performance

### Maintenance

- [ ] Respond to user reviews promptly
- [ ] Update frequently for bug fixes
- [ ] Plan feature updates
- [ ] Monitor Play Store health metrics

### Updates Path

For future updates:

```bash
# Increment version
vi app.json  # Update version and versionCode

# Rebuild
npm run eas-build-android

# Submit new build to Play Store
# Follow same submission flow
```

---

## 📊 Build Configuration Reference

### app.json (Android Settings)

```json
{
  "android": {
    "package": "com.company.appname",
    "versionCode": 1,
    "adaptiveIcon": { ... },
    "edgeToEdgeEnabled": true,
    "permissions": [
      "android.permission.INTERNET",
      "android.permission.ACCESS_NETWORK_STATE"
    ]
  }
}
```

### eas.json (Build Profiles)

```json
{
  "build": {
    "production": {
      "android": {
        "buildType": "aab",
        "distribution": "play"
      }
    }
  }
}
```

### Environment Variables (`.env.production`)

| Variable | Example | Required |
|----------|---------|----------|
| EXPO_PUBLIC_FIREBASE_API_KEY | AIzaSyD... | ✅ Yes |
| EXPO_PUBLIC_FIREBASE_PROJECT_ID | soulmate-prod | ✅ Yes |
| EXPO_PUBLIC_API_BASE_URL | https://api.app.com | ✅ Yes |
| EXPO_PUBLIC_ENABLE_ANALYTICS | true | ⚠️ Optional |
| EXPO_PUBLIC_ENABLE_CRASH_REPORTING | true | ⚠️ Optional |

---

## 🐛 Troubleshooting

### Build Fails

**Error:** `Failed to initialize Firebase`
- **Solution:** Check `EXPO_PUBLIC_FIREBASE_*` vars in `.env.production`

**Error:** `API endpoint not reachable`
- **Solution:** Verify `EXPO_PUBLIC_API_BASE_URL` and backend is running

**Error:** `Package name invalid`
- **Solution:** Update `android.package` in `app.json` (e.g., `com.company.app`)

### App Crashes on Launch

1. Check Firebase config loaded correctly
2. Verify API endpoint is reachable
3. Check RootErrorBoundary showing error details
4. Review Firebase console logs

### Play Store Rejection

**Reason:** "Requires notification permission but doesn't use it"
- **Solution:** Don't request permission in `app.json` if not needed

**Reason:** "Links to external payment system"
- **Solution:** Ensure all purchases go through Google Play billing

**Reason:** "Privacy policy missing"
- **Solution:** Add privacy policy URL to Play Console

---

## 📞 Support Resources

- **Expo Docs:** https://docs.expo.dev
- **EAS Build Docs:** https://docs.expo.dev/build/introduction/
- **Firebase Docs:** https://firebase.google.com/docs
- **Play Console Help:** https://support.google.com/googleplay
- **React Native Docs:** https://reactnative.dev

---

## 📅 Timeline

| Phase | Duration | Action |
|-------|----------|--------|
| Setup | 30 min | Install tools, configure env |
| Configuration | 1-2 hrs | Firebase, API, Play Store setup |
| First Build | 10-15 min | EAS build succeeds |
| Testing | 30 min | Test on emulator/device |
| Submission | 5 min | Upload to Play Store |
| Review | 24-48 hrs | Google review |
| Launch | 1 click | Release to production |

**Total Time to Launch:** 4-6 hours

---

## ✅ Final Verification

Before submitting to Play Store:

- [ ] App runs without crashes
- [ ] Firebase authentication works
- [ ] Avatar creation works
- [ ] API calls reach backend
- [ ] Offline mode works
- [ ] Performance is acceptable
- [ ] No console errors
- [ ] Privacy policy visible
- [ ] Support email reachable
- [ ] All permissions justified

---

## 🎉 Launch Approval

**Status:** ✅ READY FOR PRODUCTION

After completing all above steps, your app is ready for Play Store submission.

---

*For latest updates, check: https://docs.expo.dev/build/introduction/*
