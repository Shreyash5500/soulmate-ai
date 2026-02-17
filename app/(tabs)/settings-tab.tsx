import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function SettingsTabScreen() {
  const router = useRouter();

  const handleLogout = () => {
    router.push('/')
  };

  return (
    <LinearGradient colors={['#0F0F1F', '#1a1a2e']} style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Settings</Text>
          <Text style={styles.subtitle}>Manage your account</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account</Text>
          <SettingItem icon="account" label="Profile" />
          <SettingItem icon="lock" label="Password" />
          <SettingItem icon="bell" label="Notifications" />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>App</Text>
          <SettingItem icon="palette" label="Theme" />
          <SettingItem icon="translate" label="Language" />
          <SettingItem icon="information" label="About" />
        </View>

        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <LinearGradient colors={['#FF6B6B', '#c92a2a']} style={styles.gradientButton}>
            <MaterialCommunityIcons name={("logout") as any} size={20} color="#ffffff" />
            <Text style={styles.logoutText}>Sign Out</Text>
          </LinearGradient>
        </TouchableOpacity>
      </ScrollView>
    </LinearGradient>
  );
}

function SettingItem({ icon, label }: { icon: string; label: string }) {
  return (
    <View style={styles.settingItem}>
      <MaterialCommunityIcons name={icon as any} size={20} color="#FF9500" />
      <Text style={styles.settingLabel}>{label}</Text>
      <MaterialCommunityIcons name={("chevron-right") as any} size={20} color="#666" />
    </View>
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
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#b0b0b0',
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FF9500',
    marginBottom: 12,
    textTransform: 'uppercase',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    // removed `gap` — not part of RN ViewStyle typings
  },
  settingLabel: {
    flex: 1,
    fontSize: 16,
    color: '#ffffff',
  },
  logoutButton: {
    borderRadius: 12,
    overflow: 'hidden',
    marginTop: 20,
  },
  gradientButton: {
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    // removed `gap` for RN compatibility; use spacing between children
  },
  logoutText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
  },
});
