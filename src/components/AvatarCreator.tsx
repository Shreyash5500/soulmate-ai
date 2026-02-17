import React, { useEffect, useRef } from 'react';
import { Platform, View, Button, Linking, StyleSheet } from 'react-native';
import AppText from './AppText';

const READYPLAYERME_URL = 'https://studio.readyplayer.me/avatar?frameApi=true';

type Props = {
  onComplete?: (avatarUrl: string) => void;
  onCancel?: () => void;
};

export default function AvatarCreator({ onComplete, onCancel }: Props) {
  const iframeRef = useRef<any>(null);

  useEffect(() => {
    function handleMessage(event: MessageEvent) {
      const data = event.data || {};
      // ReadyPlayerMe uses different shapes; check for known fields
      const url = data?.url || data?.payload?.url || data?.detail?.url;
      const eventName = data?.eventName || data?.name;
      if (eventName === 'v1.avatar.exported' && url) {
        onComplete && onComplete(url);
      }
      // some older integrations send {source: 'readyplayerme', url}
      if (data?.source === 'readyplayerme' && data?.url) {
        onComplete && onComplete(data.url);
      }
    }

    window.addEventListener && window.addEventListener('message', handleMessage);
    return () => {
      window.removeEventListener && window.removeEventListener('message', handleMessage);
    };
  }, [onComplete]);

    if (Platform.OS !== 'web') {
    // On native, open the studio in the system browser as a fallback
    return (
      <View style={styles.container}>
        <AppText variant="body" style={styles.text}>Open ReadyPlayerMe Avatar Creator</AppText>
        <Button title="Open Creator" onPress={() => Linking.openURL(READYPLAYERME_URL)} />
        <View style={{ height: 12 }} />
        <Button title="Cancel" onPress={() => onCancel && onCancel()} />
      </View>
    );
  }

  // Web: render iframe and listen for postMessage events
  const src = READYPLAYERME_URL + '&integration=SoulmateAI';
  return (
    <div style={{ width: '100%', height: 720, backgroundColor: '#0F0F1F' }}>
      <iframe
        ref={iframeRef}
        title="ReadyPlayerMe Avatar Creator"
        src={src}
        style={{ width: '100%', height: '100%', border: 'none' }}
        allow="camera; microphone; fullscreen"
      />
    </div>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F0F1F', alignItems: 'center', justifyContent: 'center' },
  text: { color: '#fff', marginBottom: 12 }
});
