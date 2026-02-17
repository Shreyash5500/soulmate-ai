import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  const router = useRouter();
  const [isNavigating, setIsNavigating] = useState(false);
  const [routerReady, setRouterReady] = useState(false);

  useEffect(() => {
    console.log('🏠 HomeScreen mounted, router available:', !!router);
    setRouterReady(true);
  }, [router]);

  const handleNavigate = (path: string) => {
    console.log('📍 Navigate clicked:', path, 'routerReady:', routerReady);
    if (isNavigating) {
      console.log('⏳ Already navigating, ignoring click');
      return;
    }
    
    setIsNavigating(true);
    console.log('🚀 Calling router.push:', path);
    
    try {
      // `router.push` expects specific Route types; cast here for dynamic paths
      router.push(path as any);
      console.log('✅ router.push called successfully');
    } catch (e) {
      console.error('❌ Navigation error:', e);
      setIsNavigating(false);
    }
  };

  return (
    <LinearGradient colors={['#0F0F1F', '#1a1a2e']} style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>✨ Soulmate AI</Text>
          <Text style={styles.tagline}>Your AI Companion</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Welcome to Soulmate</Text>
          <Text style={styles.cardText}>
            Experience AI-powered conversations, avatar creation, and personalized interactions.
          </Text>
        </View>

        <View style={styles.buttonContainer}>
          <Pressable 
            style={({ pressed }) => [
              styles.buttonPrimary,
              pressed && { opacity: 0.7 }
            ]}
            onPress={() => handleNavigate('/auth')}
            disabled={isNavigating}
          >
            <LinearGradient colors={['#FF9500', '#FF7200']} style={styles.gradientButton}>
              <Text style={styles.buttonText}>Sign In</Text>
            </LinearGradient>
          </Pressable>

          <Pressable 
            style={({ pressed }) => [
              styles.buttonSecondary,
              pressed && { opacity: 0.7 }
            ]}
            onPress={() => handleNavigate('/home')}
            disabled={isNavigating}
          >
            <Text style={styles.buttonSecondaryText}>Continue as Guest</Text>
          </Pressable>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Powered by OpenAI & Firebase</Text>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    justifyContent: 'space-between',
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 40,
  },
  title: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
  },
  tagline: {
    fontSize: 16,
    color: '#b0b0b0',
  },
  card: {
    backgroundColor: 'rgba(255, 149, 0, 0.1)',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 149, 0, 0.3)',
    marginBottom: 30,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#FF9500',
    marginBottom: 10,
  },
  cardText: {
    fontSize: 14,
    color: '#d0d0d0',
    lineHeight: 20,
  },
  buttonContainer: {
    // removed `gap` for RN compatibility
    marginBottom: 30,
  },
  buttonPrimary: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  gradientButton: {
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonSecondary: {
    paddingVertical: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#FF9500',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
  },
  buttonSecondaryText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FF9500',
  },
  footer: {
    alignItems: 'center',
    paddingBottom: 20,
  },
  footerText: {
    fontSize: 12,
    color: '#808080',
  },
});
