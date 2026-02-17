import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

/*
 File Purpose:
 - Provide a single hub (Avatar Studio) where users can select which avatar
   creation flow they want to use: Quick, 3D Creator, Face Scan, or Collections.

 Used By:
 - Exposed as the `avatar-studio` route and is used by the tab layout.

 Navigation Dependencies:
 - Uses `router.push` to navigate to other avatar routes. Ensure destination
   routes exist (e.g., `avatar-creator-3d`, `avatar-face-scan`).

 Notes:
 - Collections is intentionally disabled and shows a placeholder alert.
 - Keep this UI presentational and avoid embedding heavy logic here.
*/

export default function AvatarStudioRoute() {
  const router = useRouter();

  return (
    <LinearGradient colors={['#0F0F1F', '#1a1a2e']} style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <MaterialCommunityIcons name="account-circle" size={40} color="#FF9500" />
          <Text style={styles.title}>Avatar Studio</Text>
          <Text style={styles.subtitle}>Choose how you'd like to create your avatar</Text>
        </View>

        <View style={styles.grid}>
          <TouchableOpacity style={styles.card} onPress={() => router.push('/(tabs)/avatar-creator')}>
            <LinearGradient colors={['#FF9500', '#FF7200']} style={styles.cardInner}>
              <MaterialCommunityIcons name="emoticon-happy" size={36} color="#fff" />
              <Text style={styles.cardTitle}>Quick</Text>
              <Text style={styles.cardDesc}>Create a simple avatar fast</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity style={styles.card} onPress={() => router.push('/(tabs)/avatar-creator-3d')}>
            <LinearGradient colors={['#9370DB', '#7B5FB8']} style={styles.cardInner}>
              <MaterialCommunityIcons name="palette" size={36} color="#fff" />
              <Text style={styles.cardTitle}>3D Creator</Text>
              <Text style={styles.cardDesc}>Full customization (3D)</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity style={styles.card} onPress={() => router.push('/(tabs)/avatar-face-scan')}>
            <LinearGradient colors={['#00D4FF', '#0099CC']} style={styles.cardInner}>
              <MaterialCommunityIcons name="camera" size={36} color="#fff" />
              <Text style={styles.cardTitle}>Face Scan</Text>
              <Text style={styles.cardDesc}>Generate from a photo</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.card, styles.disabled]} onPress={() => alert('Collections coming soon')}>
            <LinearGradient colors={['#555555', '#333333']} style={styles.cardInner}>
              <MaterialCommunityIcons name="view-grid" size={36} color="#999" />
              <Text style={[styles.cardTitle, styles.disabledText]}>Collections</Text>
              <Text style={[styles.cardDesc, styles.disabledText]}>Coming soon</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 20, paddingTop: 40 },
  header: { alignItems: 'center', marginBottom: 20 },
  title: { fontSize: 26, fontWeight: '700', color: '#fff', marginTop: 8 },
  subtitle: { fontSize: 14, color: '#A0A0B0', marginTop: 4 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' /* gap removed */ },
  card: { width: '48%', marginBottom: 12, borderRadius: 12, overflow: 'hidden' },
  cardInner: { paddingVertical: 20, alignItems: 'center', justifyContent: 'center' },
  cardTitle: { color: '#fff', fontSize: 16, fontWeight: '700', marginTop: 8 },
  cardDesc: { color: '#B0B0B0', fontSize: 12, marginTop: 6, textAlign: 'center' },
  disabled: { opacity: 0.6 },
  disabledText: { color: '#888' },
});
