import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function AvatarTabScreen() {
  const router = useRouter();

  const handleCreateEmojiAvatar = () => {
    router.push('/(tabs)/avatar-creator');
  };

  const handleCreate3DAvatar = () => {
    router.push('/(tabs)/avatar-creator-3d');
  };

  const handleFaceScan = () => {
    router.push('/(tabs)/avatar-face-scan');
  };

  return (
    <LinearGradient colors={['#0F0F1F', '#1a1a2e']} style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <MaterialCommunityIcons name={('face') as any} size={32} color="#FF9500" />
          <Text style={styles.title}>Avatar Studio</Text>
          <Text style={styles.subtitle}>Create and customize your AI avatar</Text>
        </View>

        <View style={styles.singleEntryContainer}>
          <TouchableOpacity
            onPress={() => router.push('/(tabs)/avatar-studio')}
            style={styles.studioButton}
          >
            <LinearGradient colors={['#FF9500', '#FF7200']} style={styles.studioInner}>
              <MaterialCommunityIcons name={('account-circle') as any} size={40} color="#fff" />
              <View style={{ marginLeft: 12 }}>
                <Text style={styles.studioTitle}>Avatar Studio</Text>
                <Text style={styles.studioSubtitle}>Simple • 3D • Face Scan • Collections</Text>
              </View>
            </LinearGradient>
          </TouchableOpacity>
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
    padding: 20,
    paddingTop: 40,
  },
  header: {
    marginBottom: 30,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
    marginTop: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#b0b0b0',
  },
  singleEntryContainer: { marginBottom: 20 },
  studioButton: { borderRadius: 14, overflow: 'hidden' },
  studioInner: { flexDirection: 'row', alignItems: 'center', padding: 18 },
  studioTitle: { color: '#fff', fontSize: 18, fontWeight: '700' },
  studioSubtitle: { color: '#B0B0B0', fontSize: 12, marginTop: 4 },
  createOptions: {
    flexDirection: 'row',
    // `gap` removed for RN compatibility; use spacing on children instead
    marginBottom: 30,
  },
  optionButton: {
    flex: 1,
    borderRadius: 12,
    overflow: 'hidden',
  },
  gradientButton: {
    paddingVertical: 20,
    alignItems: 'center',
    justifyContent: 'center',
    // removed `gap` for RN compatibility
  },
  optionEmoji: {
    fontSize: 32,
  },
  optionText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
  },
  optionDesc: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.7)',
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginTop: 10,
    marginBottom: 4,
  },
  sectionDesc: {
    fontSize: 12,
    color: '#b0b0b0',
    marginBottom: 16,
  },
  avatarsList: {
    // removed `gap` for RN compatibility
  },
  noAvatars: {
    fontSize: 14,
    color: '#b0b0b0',
    textAlign: 'center',
    paddingVertical: 40,
  },
  comingSoon: {
    opacity: 0.6,
  },
  comingSoonText: {
    opacity: 0.7,
  },
  avatarCard: {
    width: '30%',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 149, 0, 0.2)',
  },
  avatarPlaceholder: {
    width: 60,
    height: 60,
    backgroundColor: 'rgba(255, 149, 0, 0.1)',
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  avatarName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 4,
  },
  avatarDesc: {
    fontSize: 12,
    color: '#808080',
    textAlign: 'center',
  },
});
