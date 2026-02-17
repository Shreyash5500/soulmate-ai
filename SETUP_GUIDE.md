# Soulmate AI - Setup & Configuration Guide

## ✨ What's New

Your app now has:
- ✅ **Real AI Responses** - Working AI engine with mock responses (can upgrade to OpenAI)
- ✅ **Simple Emoji Avatars** - Kid-friendly avatar system anyone can customize  
- ✅ **Better UI** - More engaging and easy to navigate
- ✅ **Firebase Ready** - Configuration set up for real authentication

---

## 🚀 Quick Start

### 1. **Firebase Setup** (Optional but Recommended)

The app is currently using **mock Firebase**. To enable real Firebase:

1. Go to [Firebase Console](https://firebase.google.com/)
2. Create a new project
3. Enable Authentication (Email/Password, Anonymous)
4. Copy your credentials
5. Update `.env.local`:

```env
EXPO_PUBLIC_FIREBASE_API_KEY=your_key_here
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=your_domain.firebaseapp.com
EXPO_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=your_bucket.appspot.com
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
EXPO_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abc123
```

### 2. **AI Setup** (Optional but Recommended)

Currently using **Mock AI** with fun responses.

To upgrade to **Real OpenAI**:

1. Go to [OpenAI Platform](https://platform.openai.com/api-keys)
2. Create an API key
3. Update `.env.local`:

```env
EXPO_PUBLIC_AI_PROVIDER=openai
EXPO_PUBLIC_OPENAI_API_KEY=sk_test_your_key_here
EXPO_PUBLIC_USE_MOCK_AI=false
```

---

## 📱 Avatar System

### Simple & Kid-Friendly
- **8 Base Avatars**: ✨ Sparkle, ⭐ Star, 💜 Heart, 🌙 Moon, ☀️ Sun, 🌸 Flower, 🌈 Rainbow, 🦋 Butterfly
- **Accessories**: Glasses, ribbons, hats, watches, jewelry, stars, planes, balloons
- **Moods**: Happy, Cool, Thinking, Sleepy, Amazed, Love, Party, Chill
- **Custom Names**: Give your avatar any name you want

### How to Create Avatar
1. Tap "Avatar" tab
2. Pick a base avatar
3. (Optional) Add accessories
4. (Optional) Choose a mood  
5. Tap "Create My Avatar!"

---

## 💬 Chatting with Your Avatar

### Features
- ✨ Real-time AI responses
- 📝 Type or use voice (coming soon)
- 😊 Personalized responses using avatar name
- 🎨 Emoji-based interactions

### Current AI
- **Mock Mode** (Default): Fast, fun, emoji-filled responses
- **OpenAI Mode** (Premium): More intelligent, natural conversations

### Try It!
Go to the Chat tab and start talking to your avatar!

---

## 🔧 Configuration File Locations

- `.env.local` - API keys and secrets (keep this safe!)
- `src/data/simpleAvatars.ts` - Avatar definitions
- `src/services/aiService.ts` - AI response logic
- `app/(tabs)/chat.tsx` - Chat UI

---

## 🎯 For Parents/Teachers

This app is designed to be:
- ✅ **Safe** - No external connections except Firebase/OpenAI (both vetted)
- ✅ **Kid-Friendly** - Simple interface, fun emojis, encouraging responses
- ✅ **Educational** - Teaches kids to communicate and express themselves
- ✅ **Customizable** - Easy to adjust avatars and responses

---

## 📋 System Requirements

- **React Native 0.71+**
- **Expo 48+**
- **Node.js 16+**
- **npm or yarn**

## Running the App

```bash
npm install
npx expo start

# Then:
# Press: i for iOS
#        a for Android
#        w for Web
```

---

## 🐛 Troubleshooting

### Chat responses are generic?
→ Check `EXPO_PUBLIC_USE_MOCK_AI=true` in `.env.local` (this is normal!)

### Firebase initialization error?
→ Firebase config uses demo credentials. Update `.env.local` with real ones.

### Avatar not showing?
→ Make sure you've created an avatar in the Avatar Creator first.

### Want real AI?
→ Get OpenAI API key and update `.env.local`:
```env
EXPO_PUBLIC_OPENAI_API_KEY=sk_test_...
EXPO_PUBLIC_USE_MOCK_AI=false
```

---

## 📚 Next Steps

1. ✅ Test the avatar creation
2. ✅ Chat with your avatar
3. ✅ (Optional) Set up Firebase
4. ✅ (Optional) Set up OpenAI for real AI

---

Happy chatting! 🎉✨
