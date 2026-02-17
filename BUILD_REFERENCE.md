# 🔨 Quick Build Reference Guide

## Prerequisites

```bash
# Install EAS CLI
npm install -g eas-cli

# Login to EAS
eas login

# Install dependencies
npm install
```

---

## Common Build Commands

### Development Build (Testing)

```bash
# Preview build (APK for testing)
npm run android

# Or with specific profile
eas build --platform android --profile preview
```

### Production Build (Play Store)

```bash
# Full production build (AAB for Play Store)
npm run eas-build-android

# Or explicit
eas build --platform android --profile production
```

### Staging Build (Testing on real device)

```bash
# Internal testing (APK)
eas build --platform android --profile staging
```

---

## With Environment Variables

### Set Variables Before Build

**Option 1: Interactive (Recommended)**

```bash
# EAS will prompt for secrets
npm run eas-build-android

# Enter Firebase credentials when prompted
# Enter API endpoint when prompted
```

**Option 2: Create .env.production**

```bash
# Copy template
cp .env.example .env.production

# Edit with real values
nano .env.production

# Build (variables loaded automatically)
npm run eas-build-android
```

**Option 3: Command Line (Dev Only)**

```bash
export EXPO_PUBLIC_FIREBASE_API_KEY="xxx"
export EXPO_PUBLIC_FIREBASE_PROJECT_ID="yyy"
export EXPO_PUBLIC_API_BASE_URL="https://api.example.com"

npm run eas-build-android
```

---

## Build Monitoring

### Check Build Status

```bash
# List recent builds
eas build:list

# View specific build
eas build --platform android --status

# Watch build in real-time
eas build --platform android --wait
```

### View Logs

```bash
# Stream build logs
eas build --platform android --logs <BUILD_ID>

# Save logs to file
eas build --platform android --logs <BUILD_ID> > build.log
```

### Download Build

```bash
# Download APK
eas build:download --id <BUILD_ID>

# Example with specific extension
# Downloads .aab by default for production
# Downloads .apk for preview/staging
```

---

## Quick Troubleshooting

### Firebase Config Error

**Error:** `Firebase initialization failed`

```bash
# Check variables are set
echo $EXPO_PUBLIC_FIREBASE_API_KEY

# Verify .env.production exists
ls -la .env.production

# Re-export variables
source .env.production

# Retry build
npm run eas-build-android
```

### API Endpoint Not Found

**Error:** `Cannot reach API endpoint`

```bash
# Verify API URL
echo $EXPO_PUBLIC_API_BASE_URL

# Test API connectivity
curl https://api.yourdomain.com/health

# Update .env.production if needed
# Retry build
```

### Package Name Invalid

**Error:** `Invalid package name`

```bash
# Check app.json android.package
cat app.json | grep package

# Must be format: com.company.app
# No spaces, special chars, or uppercase

# Update if needed
nano app.json

# Retry build
```

### Build Fails to Start

**Error:** `Keystore not found`

```bash
# First time only - EAS creates certificate automatically
# Just retry build

npm run eas-build-android
```

---

## Version Management

### Increment Version for New Release

```bash
# Edit app.json
nano app.json

# Change version: "1.0.0" → "1.0.1"
# Change versionCode: 1 → 2

# Save and rebuild
npm run eas-build-android
```

### Version Format

- **version**: Semantic (1.0.0)
  - 1 = Major (big changes)
  - 0 = Minor (features)
  - 0 = Patch (bug fixes)

- **versionCode**: Integer (1, 2, 3...)
  - Must increment for each Play Store release
  - Never goes backwards

---

## Environment Configuration

### Variables Available in App

```typescript
// In your code:
process.env.EXPO_PUBLIC_FIREBASE_API_KEY // ✅ Accessible
process.env.EXPO_PUBLIC_API_BASE_URL      // ✅ Accessible
process.env.EXPO_PUBLIC_ENABLE_ANALYTICS  // ✅ Accessible

// Private variables NOT accessible (use eas.json secrets instead)
process.env.PRIVATE_VAR  // ❌ Not accessible
```

### Load Variables in Code

```typescript
// src/config.ts
export const API_BASE_URL = process.env.EXPO_PUBLIC_API_BASE_URL || 'http://localhost:3000';

export const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY || '',
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN || '',
  // ...
};
```

---

## Signing & Certificates

### Auto-Signing (Recommended)

```bash
# EAS handles signing automatically
# Just set up Play Store credentials
npm run eas-build-android
```

### Manual Signing (Advanced)

```bash
# Create keystore
keytool -genkey -v -keystore android-release-keystore.jks \
  -keyalg RSA -keysize 2048 -validity 10000 \
  -alias android-release-key

# Configure in eas.json if needed
```

### Play Store Signing

```bash
# Google Play handles signing after upload
# You upload to Play Store, they sign it
# Keep your signing key safe!
```

---

## Performance Checks

### Before Submission

```bash
# Check bundle size
# Run build and check .aab size

# Should be < 50MB

# Check app startup time
# Install on emulator and measure

# Should be < 2.5 seconds

# Check memory usage
# Run app for 5 minutes

# Should stay < 180MB
```

---

## Release Process

### Step-by-Step

```bash
# 1. Prepare
cp .env.example .env.production
# Edit .env.production with real values

# 2. Increment version
nano app.json

# 3. Build
npm run eas-build-android

# 4. Download
eas build:download --id <BUILD_ID>

# 5. Upload to Play Store
# Go to Play Console, create release, upload AAB

# 6. Submit for review
# Click "Submit for review" in Play Console

# 7. Wait for approval
# Usually 24-48 hours

# 8. Release to production
# Click "Release to production" when approved
```

---

## Useful Links

- **EAS Documentation:** https://docs.expo.dev/build/introduction/
- **Play Store Console:** https://play.google.com/console/
- **Firebase Console:** https://console.firebase.google.com/
- **Build Status:** https://expo.dev/dashboard

---

## Emergency Commands

### Clear Cache (if build fails mysteriously)

```bash
# Clear npm cache
npm cache clean --force

# Clear EAS cache
eas build:cancel  # Cancel any in-progress builds

# Reinstall dependencies
rm -rf node_modules
npm install

# Try again
npm run eas-build-android
```

### Recovery After Failed Build

```bash
# Check what went wrong
eas build:list

# View logs of failed build
eas build --platform android --logs <FAILED_BUILD_ID>

# Fix the issue
# Retry

npm run eas-build-android
```

---

## Build Profiles

| Profile | Type | Output | Use Case |
|---------|------|--------|----------|
| preview | APK | .apk | Internal testing |
| staging | APK | .apk | Team testing |
| production | AAB | .aab | Play Store release |

---

## Quick FAQ

**Q: How do I test the production build locally?**
```bash
# Download APK from preview build
eas build --platform android --profile preview

# Install on emulator/device
adb install app.apk
```

**Q: How do I update after submission?**
```bash
# Update version codes in app.json
# Rebuild with new version
npm run eas-build-android
# Submit new build to Play Store
```

**Q: How long does a build take?**
- 10-15 minutes typically
- First build may take 20+ minutes
- Check EAS dashboard for real-time status

**Q: Can I cancel a build in progress?**
```bash
eas build:cancel --id <BUILD_ID>
```

**Q: What if I forget to commit version change?**
- No problem, you can fix it
- Rebuild with correct version
- Every build ID is unique
- Only the final version matters to Play Store

---

**Version:** 1.0  
**Last Updated:** February 12, 2026
