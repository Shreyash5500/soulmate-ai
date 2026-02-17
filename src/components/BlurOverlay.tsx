import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';

const BlurView: any = (() => {
  try {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    return require('expo-blur').BlurView;
  } catch {
    const Fallback = (props: any) => <View style={props.style}>{props.children}</View>;
    Fallback.displayName = 'BlurViewFallback';
    return Fallback;
  }
})();

const BlurOverlay = ({ children, intensity = 40, style }: { children?: any; intensity?: number; style?: ViewStyle }) => {
  return (
    <BlurView intensity={intensity} tint="dark" style={[styles.overlay, style]}>
      {children}
    </BlurView>
  );
};

BlurOverlay.displayName = 'BlurOverlay';

export default BlurOverlay;

const styles = StyleSheet.create({
  overlay: { padding: 12, borderRadius: 12 }
});
