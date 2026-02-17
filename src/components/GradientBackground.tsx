import React from 'react';
import { View, StyleSheet, ViewStyle, Platform } from 'react-native';
import { useTheme } from '../theme/ThemeProvider';

const LinearGradient = Platform.OS === 'web' ? View : require('expo-linear-gradient').LinearGradient;

export default function GradientBackground({ children, style }: { children: any; style?: ViewStyle }) {
  const theme = useTheme();
  
  if (Platform.OS === 'web') {
    // Fallback for web: use background color instead
    return (
      <View style={[styles.container, { backgroundColor: theme.colors.backgroundDark }, style]}>
        {children}
      </View>
    );
  }
  
  const colors = [theme.colors.primaryGradientStart, theme.colors.primaryGradientEnd];
  return (
    <LinearGradient colors={colors} style={[styles.container, style]}>
      {children}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 }
});
