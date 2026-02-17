import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SIMPLE_AVATARS, SIMPLE_CUSTOMIZATION_OPTIONS } from '../data/simpleAvatars';
import { useAvatarStore } from '../store/avatarStore';

export default function AvatarSelection({ navigation }: any) {
  const setSelected = useAvatarStore((s) => s.setSelected);
  const [selectedAvatar, setSelectedAvatar] = useState(SIMPLE_AVATARS[0]);
  const [selectedAccessory, setSelectedAccessory] = useState('');
  const [selectedMood, setSelectedMood] = useState('😊 Happy');
  const [customName, setCustomName] = useState(`${SIMPLE_AVATARS[0].name}`);

  const handleSelectAvatar = (avatar: typeof SIMPLE_AVATARS[0]) => {
    setSelectedAvatar(avatar);
    setCustomName(avatar.name);
  };

  const handleCreateAvatar = () => {
    const newAvatar = {
      id: Date.now().toString(),
      name: customName,
      customization: {
        emoji: selectedAvatar.emoji,
        accessory: selectedAccessory,
        mood: selectedMood,
        backgroundColor: selectedAvatar.color,
      },
    };
    setSelected(newAvatar as any);
    navigation.replace('PersonalitySetup', { avatarId: newAvatar.id });
  };

  return (
    <LinearGradient colors={['#0F0F1F', '#1a1a2e']} style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.header}>✨ Pick Your Avatar</Text>
        <Text style={styles.subtitle}>Easy & Fun!</Text>

        {/* Avatar Preview */}
        <View style={[styles.previewCard, { backgroundColor: selectedAvatar.color + '33' }]}>
          <Text style={styles.emoji}>{selectedAvatar.emoji}</Text>
          {selectedAccessory && <Text style={styles.accessoryEmoji}>{selectedAccessory}</Text>}
          <Text style={styles.moodText}>{selectedMood.split(' ')[0]}</Text>
        </View>

        {/* Avatar Name Display */}
        <View style={styles.inputSection}>
          <Text style={styles.label}>Avatar Name</Text>
          <Text style={styles.inputBox}>{customName}</Text>
        </View>

        {/* Avatar Selection Grid */}
        <Text style={styles.label}>Choose Avatar</Text>
        <View style={styles.gridContainer}>
          {SIMPLE_AVATARS.map((avatar) => (
            <TouchableOpacity
              key={avatar.id}
              onPress={() => handleSelectAvatar(avatar)}
              style={[
                styles.avatarOption,
                selectedAvatar.id === avatar.id && styles.selectedOption,
              ]}
            >
              <Text style={styles.avatarEmoji}>{avatar.emoji}</Text>
              <Text style={styles.avatarLabel}>{avatar.name}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Accessory Selection */}
        <Text style={styles.label}>Add Accessory (Optional)</Text>
        <View style={styles.horizontalScroll}>
          {SIMPLE_CUSTOMIZATION_OPTIONS.accessories.map((emoji, idx) => (
            <TouchableOpacity
              key={idx}
              onPress={() => setSelectedAccessory(emoji)}
              style={[
                styles.accessoryButton,
                selectedAccessory === emoji && styles.selectedAccessory,
              ]}
            >
              <Text style={styles.accessoryOptionEmoji}>{emoji}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Mood Selection */}
        <Text style={styles.label}>Choose Mood</Text>
        <View style={styles.moodGrid}>
          {SIMPLE_CUSTOMIZATION_OPTIONS.moods.map((mood, idx) => (
            <TouchableOpacity
              key={idx}
              onPress={() => setSelectedMood(mood)}
              style={[
                styles.moodButton,
                selectedMood === mood && styles.selectedMood,
              ]}
            >
              <Text style={styles.moodButtonText}>{mood}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Create Button */}
        <TouchableOpacity
          onPress={handleCreateAvatar}
          style={styles.createButton}
        >
          <LinearGradient colors={['#FF9500', '#FF7200']} style={styles.gradient}>
            <Text style={styles.createButtonText}>✨ Create My Avatar! ✨</Text>
          </LinearGradient>
        </TouchableOpacity>

        <View style={{ height: 20 }} />
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  header: { fontSize: 28, fontWeight: '700', color: '#fff', marginTop: 16 },
  subtitle: { fontSize: 16, color: '#A0A0B0', marginBottom: 16 },
  previewCard: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
    paddingVertical: 40,
    marginBottom: 20,
    position: 'relative',
  },
  emoji: { fontSize: 80, marginBottom: 8 },
  accessoryEmoji: { fontSize: 32, position: 'absolute', right: 20, top: 30 },
  moodText: { fontSize: 32, marginTop: 8 },
  inputSection: { marginBottom: 20 },
  label: { fontSize: 14, fontWeight: '600', color: '#FF9500', marginBottom: 10, marginTop: 16 },
  inputBox: {
    backgroundColor: '#2a2a3e',
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    padding: 12,
    borderRadius: 12,
    textAlign: 'center',
  },
  gridContainer: { flexDirection: 'row', flexWrap: 'wrap' /* gap removed */, marginBottom: 16 },
  avatarOption: {
    width: '30%',
    aspectRatio: 1,
    backgroundColor: '#2a2a3e',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedOption: { borderColor: '#FF9500', backgroundColor: '#FF9500' + '22' },
  avatarEmoji: { fontSize: 40, marginBottom: 4 },
  avatarLabel: { fontSize: 12, color: '#A0A0B0', fontWeight: '500' },
  horizontalScroll: { flexDirection: 'row', /* gap removed */ marginBottom: 20, flexWrap: 'wrap' },
  accessoryButton: {
    width: '22%',
    aspectRatio: 1,
    backgroundColor: '#2a2a3e',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedAccessory: { borderColor: '#FF9500', backgroundColor: '#FF9500' + '22' },
  accessoryOptionEmoji: { fontSize: 32 },
  moodGrid: { flexDirection: 'row', flexWrap: 'wrap' /* gap removed */, marginBottom: 20 },
  moodButton: {
    flex: 1,
    minWidth: '47%',
    backgroundColor: '#2a2a3e',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedMood: { borderColor: '#FF9500', backgroundColor: '#FF9500' + '22' },
  moodButtonText: { color: '#fff', fontWeight: '500', fontSize: 13 },
  createButton: { marginBottom: 20 },
  gradient: { paddingVertical: 16, paddingHorizontal: 20, borderRadius: 12, alignItems: 'center' },
  createButtonText: { color: '#fff', fontSize: 18, fontWeight: '700' },
});
