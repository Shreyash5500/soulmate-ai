import { Stack } from 'expo-router';
import { useEffect, useState } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { initFirebase } from '../src/firebase/initFirebase';

export default function RootLayout() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    async function start() {
      try {
        await initFirebase(); // 👈 THIS WAS MISSING / BROKEN
        setReady(true);
      } catch (e) {
        console.error('Firebase init failed', e);
      }
    }

    start();
  }, []);

  if (!ready) {
    return null; // temporary loading
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <Stack screenOptions={{ headerShown: false }} />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
