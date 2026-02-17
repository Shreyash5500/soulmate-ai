import React from 'react';
import { StyleSheet, View } from 'react-native';
import AppText from '../components/AppText';
import AvatarView from '../components/AvatarView';
import FloatingMic from '../components/FloatingMic';
import GlassCard from '../components/GlassCard';
import GradientBackground from '../components/GradientBackground';
import { useAvatarStore } from '../store/avatarStore';
import { useTheme } from '../theme/ThemeProvider';

export default function MainScreen() {
  const avatar = useAvatarStore((s) => s.selected);
  const theme = useTheme();

  return (
    <GradientBackground>
      <View style={[styles.container]}> 
        <View style={styles.headerRow}>
          <AppText variant="h3" weight="medium" style={styles.title}>💬 Chat with {avatar?.name || 'Your Avatar'}</AppText>
        </View>

        <GlassCard style={{ margin: 16, padding: 0, overflow: 'hidden' }}>
          <AvatarView />
        </GlassCard>

        <View style={styles.infoBox}>
          <AppText variant="body" style={styles.infoText}>
            Tap the 🎤 to talk or go to Chat tab to type!
          </AppText>
        </View>
        
        <FloatingMic onPress={() => { /* TODO: start voice flow */ }} />
      </View>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  headerRow: { marginTop: 18, marginHorizontal: 16, marginBottom: 8 },
  title: { color: '#fff', fontSize: 18, fontWeight: '700' },
  infoBox: {
    marginHorizontal: 16,
    backgroundColor: '#2a2a3e',
    borderRadius: 12,
    padding: 12,
    marginBottom: 20,
  },
  infoText: { color: '#A0A0B0', textAlign: 'center', fontSize: 14 }
});
