import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useAvatarStore } from '../store/avatarStore';

export default function AvatarView() {
  const selected = useAvatarStore((s) => s.selected);

  if (!selected) {
    return (
      <View style={styles.container}>
        <Text style={styles.placeholder}>👤</Text>
        <Text style={styles.text}>No avatar selected</Text>
      </View>
    );
  }

  const customization = selected.customization as any;
  const emoji = customization?.emoji || '✨';
  const accessory = customization?.accessory || '';
  const mood = customization?.mood?.split(' ')[0] || '😊';

  return (
    <View style={[styles.container, { backgroundColor: customization?.backgroundColor + '22' }]}>
      <View style={styles.avatarDisplay}>
        <Text style={styles.mainEmoji}>{emoji}</Text>
        {accessory && <Text style={styles.accessory}>{accessory}</Text>}
      </View>
      <Text style={styles.mood}>{mood}</Text>
      <Text style={styles.name}>{selected.name}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 360,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
    paddingVertical: 20,
    position: 'relative',
  },
  avatarDisplay: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  mainEmoji: {
    fontSize: 120,
    marginBottom: 8,
  },
  accessory: {
    fontSize: 50,
    position: 'absolute',
    right: -20,
    top: 20,
  },
  mood: {
    fontSize: 48,
    marginBottom: 8,
  },
  name: {
    fontSize: 20,
    fontWeight: '600',
    color: '#fff',
    marginTop: 8,
  },
  placeholder: {
    fontSize: 80,
    marginBottom: 12,
  },
  text: {
    color: '#A0A0B0',
    fontSize: 16,
  },
});
