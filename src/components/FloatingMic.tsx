import React from 'react';
import { TouchableOpacity, View, StyleSheet } from 'react-native';
import { useTheme } from '../theme/ThemeProvider';

export default function FloatingMic({ onPress }: any) {
  const theme = useTheme();
  return (
    <TouchableOpacity onPress={onPress} style={[styles.container, { backgroundColor: theme.colors.primaryGradientEnd }]}> 
      <View style={styles.dot} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    right: 24,
    bottom: 36,
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 8
  },
  dot: { width: 18, height: 18, borderRadius: 9, backgroundColor: '#fff' }
});
