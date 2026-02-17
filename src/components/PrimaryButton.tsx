import React from 'react';
import { TouchableOpacity, StyleSheet, ViewStyle, Platform, View } from 'react-native';
import AppText from './AppText';
import { useTheme } from '../theme/ThemeProvider';

const LinearGradient = Platform.OS === 'web' ? View : require('expo-linear-gradient').LinearGradient;

export default function PrimaryButton({ title, onPress, style }: { title: string; onPress?: () => void; style?: ViewStyle }) {
  const theme = useTheme();
  const colors = [theme.colors.primaryGradientStart, theme.colors.primaryGradientEnd];
  
  // On web, use simple solid color background
  const bgColor = Platform.OS === 'web' ? theme.colors.primaryGradientStart : undefined;
  
  return (
    <TouchableOpacity onPress={onPress} style={[{ borderRadius: theme.ui.buttonRadius }, style]}>
      {Platform.OS === 'web' ? (
        <View style={[styles.web, { backgroundColor: bgColor, borderRadius: theme.ui.buttonRadius }]}>
          <AppText variant="body" weight="bold" style={styles.text}>{title}</AppText>
        </View>
      ) : (
        <LinearGradient colors={colors} style={[styles.gradient, { borderRadius: theme.ui.buttonRadius }]}>
          <AppText variant="body" weight="bold" style={styles.text}>{title}</AppText>
        </LinearGradient>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  gradient: { paddingVertical: 12, paddingHorizontal: 18, alignItems: 'center' },
  web: { paddingVertical: 12, paddingHorizontal: 18, alignItems: 'center' },
  text: { color: '#fff', fontWeight: '700' }
});
