import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { useAvatarStore } from '../store/avatarStore';
import GradientBackground from '../components/GradientBackground';
import GlassCard from '../components/GlassCard';
import PrimaryButton from '../components/PrimaryButton';
import AppText from '../components/AppText';

export default function PersonalitySetup({ route, navigation }: any) {
  const avatar = useAvatarStore((s) => s.selected);

  return (
    <GradientBackground>
      <View style={styles.container}>
        <GlassCard style={{ alignItems: 'center' }}>
          <AppText variant="h3" weight="medium" style={styles.title}>Personality Setup</AppText>
          {avatar ? (
            <View style={styles.previewRow}>
              <Image source={{ uri: avatar.thumbnail }} style={styles.thumb} />
              <AppText variant="body" style={styles.avatarName}>{avatar.name}</AppText>
            </View>
          ) : (
            <AppText variant="body" style={{ color: '#A0A0B0' }}>No avatar selected</AppText>
          )}
          <PrimaryButton title="Start" onPress={() => navigation.replace('Main')} />
        </GlassCard>
      </View>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F0F1F', alignItems: 'center', justifyContent: 'center' },
  title: { color: '#fff', fontSize: 22, marginBottom: 12 },
  previewRow: { alignItems: 'center', marginBottom: 16 },
  thumb: { width: 120, height: 120, borderRadius: 16, marginBottom: 8 },
  avatarName: { color: '#fff', fontSize: 18 }
});
