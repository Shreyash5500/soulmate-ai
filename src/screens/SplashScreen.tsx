import React from 'react';
import { View, StyleSheet } from 'react-native';
import AppText from '../components/AppText';
import { useTheme } from '../theme/ThemeProvider';
import GradientBackground from '../components/GradientBackground';
import GlassCard from '../components/GlassCard';

export default function SplashScreen() {
  const theme = useTheme();
  return (
    <GradientBackground>
      <View style={[styles.container, { backgroundColor: 'transparent' }]}> 
        <GlassCard style={{ alignItems: 'center' }}>
          <AppText variant="h1" weight="bold" style={{ color: theme.colors.textPrimary }}>{'Soulmate AI'}</AppText>
          <AppText variant="h3" weight="regular" style={{ color: theme.colors.textSecondary }}>{'Midnight Nebula'}</AppText>
        </GlassCard>
      </View>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 36, fontWeight: '700' },
  subtitle: { marginTop: 8 }
});
