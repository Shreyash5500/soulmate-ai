import React from 'react';
import { StyleSheet, ViewStyle, NativeModules, Platform, View } from 'react-native';
import { useTheme } from '../theme/ThemeProvider';

const BlurView = Platform.OS === 'web' ? View : 
  (() => {
    try {
      return require('expo-blur').BlurView;
    } catch {
      return View;
    }
  })();

export default function GlassCard({ children, style }: { children?: any; style?: ViewStyle }) {
  const theme = useTheme();
  
  // On web, use a simple semi-transparent background
  if (Platform.OS === 'web') {
    return (
      <View style={[styles.card, { backgroundColor: theme.colors.glassSurface, borderColor: 'rgba(255,255,255,0.1)' }, style]}>
        {children}
      </View>
    );
  }

  return (
    <BlurView intensity={30} tint="dark" style={[styles.card, style, { backgroundColor: theme.colors.glassSurface }]}> 
      {children}
    </BlurView>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)'
  }
});
