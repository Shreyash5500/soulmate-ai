import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <LinearGradient colors={['#0F0F1F', '#1a1a2e']} style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>

        <View style={styles.header}>
          <Text style={styles.title}>Guest Mode</Text>
          <Text style={styles.subtitle}>Explore Soulmate AI</Text>
        </View>

        <View style={styles.card}>
          <MaterialCommunityIcons name={("info") as any} size={32} color="#FF9500" style={{ marginBottom: 12 }} />
          <Text style={styles.cardTitle}>Welcome to Soulmate</Text>
          <Text style={styles.cardText}>
            You're browsing in guest mode. Sign in to save your avatars and conversations.
          </Text>
        </View>

        <View style={styles.featuresList}>
          <FeatureItem icon="chat" title="AI Conversations" desc="Chat with intelligent avatars" />
          <FeatureItem icon="palette" title="Avatar Creation" desc="Design custom AI companions" />
          <FeatureItem icon="brain" title="Personality Setup" desc="Customize avatar personality" />
          <FeatureItem icon="database" title="Cloud Sync" desc="Save to cloud (Sign in for this)" />
        </View>

        <TouchableOpacity style={styles.signInButton} onPress={() => router.replace('/auth')}>
          <LinearGradient colors={['#FF9500', '#FF7200']} style={styles.gradientButton}>
            <Text style={styles.buttonText}>Sign In Now</Text>
          </LinearGradient>
        </TouchableOpacity>
      </ScrollView>
    </LinearGradient>
  );
}

function FeatureItem({ icon, title, desc }: { icon: string; title: string; desc: string }) {
  return (
    <View style={styles.featureItem}>
      <MaterialCommunityIcons name={icon as any} size={24} color="#FF9500" />
      <View style={styles.featureContent}>
        <Text style={styles.featureTitle}>{title}</Text>
        <Text style={styles.featureDesc}>{desc}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    padding: 20,
    paddingTop: 40,
  },
  backButton: {
    marginBottom: 20,
  },
  backText: {
    fontSize: 16,
    color: '#FF9500',
    fontWeight: '600',
  },
  header: {
    marginBottom: 30,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#b0b0b0',
  },
  card: {
    backgroundColor: 'rgba(255, 149, 0, 0.1)',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 149, 0, 0.3)',
    marginBottom: 30,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FF9500',
    marginBottom: 8,
  },
  cardText: {
    fontSize: 14,
    color: '#d0d0d0',
    textAlign: 'center',
  },
  featuresList: {
    // removed `gap` for RN compatibility; use per-item margin
    marginBottom: 30,
  },
  featureItem: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 16,
    // removed `gap` from style
    alignItems: 'flex-start',
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 4,
  },
  featureDesc: {
    fontSize: 13,
    color: '#b0b0b0',
  },
  signInButton: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  gradientButton: {
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
  },
});
