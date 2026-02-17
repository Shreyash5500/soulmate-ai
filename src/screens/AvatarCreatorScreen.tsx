import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SIMPLE_AVATARS, SIMPLE_CUSTOMIZATION_OPTIONS } from '../data/simpleAvatars';
import { useAvatarStore } from '../store/avatarStore';

export default function AvatarCreatorScreen({ navigation }: any) {
  const setSelected = useAvatarStore((s) => s.setSelected);
  const [selectedAvatar, setSelectedAvatar] = useState(SIMPLE_AVATARS[0]);
  const [selectedAccessory, setSelectedAccessory] = useState('');
  const [selectedMood, setSelectedMood] = useState('😊 Happy');
  const [customName, setCustomName] = useState('My Avatar');

  const handleCreateAvatar = () => {
    try {
      const avatarId = `avatar_${Date.now()}`;
      
      const avatar = {
        id: avatarId,
        name: customName,
        customization: {
          emoji: selectedAvatar.emoji,
          accessory: selectedAccessory,
          mood: selectedMood,
          backgroundColor: selectedAvatar.color,
        },
        timestamp: Date.now(),
        synced: false,
      };

      setSelected(avatar as any);

      Alert.alert(
        'Success! ✨',
        `${customName} has been created!`,
        [
          {
            text: 'OK',
            onPress: () => navigation.replace('PersonalitySetup', { avatarId }),
          },
        ]
      );
    } catch (error) {
      Alert.alert('Error', `Failed to create avatar`);
    }
  };

  return (
    <LinearGradient colors={['#0F0F1F', '#1a1a2e']} style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>

        <Text style={styles.header}>🎨 Create Your Avatar</Text>
        <Text style={styles.subtitle}>Make it yours!</Text>

        {/* Avatar Preview */}
        <View style={[styles.previewCard, { backgroundColor: selectedAvatar.color + '33' }]}>
          <Text style={styles.emoji}>{selectedAvatar.emoji}</Text>
          {selectedAccessory && <Text style={styles.accessoryEmoji}>{selectedAccessory}</Text>}
          <Text style={styles.moodText}>{selectedMood.split(' ')[0]}</Text>
        </View>

        {/* Name Input Section */}
        <View style={styles.section}>
          <Text style={styles.label}>Give Your Avatar a Name</Text>
          <Text style={styles.nameDisplay}>{customName}</Text>
        </View>

        {/* Avatar Selection */}
        <View style={styles.section}>
          <Text style={styles.label}>Pick a Base Avatar</Text>
          <View style={styles.gridContainer}>
            {SIMPLE_AVATARS.map((avatar) => (
              <TouchableOpacity
                key={avatar.id}
                onPress={() => {
                  setSelectedAvatar(avatar);
                  setCustomName(avatar.name);
                }}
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
        </View>

        {/* Accessory Selection */}
        <View style={styles.section}>
          <Text style={styles.label}>🎁 Add an Accessory (Optional)</Text>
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
        </View>

        {/* Mood Selection */}
        <View style={styles.section}>
          <Text style={styles.label}>😊 Choose a Mood</Text>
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
        </View>

        {/* Create Button */}
        <TouchableOpacity
          onPress={handleCreateAvatar}
          style={styles.createButton}
        >
          <LinearGradient colors={['#FF9500', '#FF7200']} style={styles.gradient}>
            <Text style={styles.createButtonText}>✨ Create Avatar! ✨</Text>
          </LinearGradient>
        </TouchableOpacity>

        <View style={{ height: 20 }} />
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  backButton: { marginTop: 8, marginBottom: 8 },
  backText: { color: '#FF9500', fontSize: 16, fontWeight: '600' },
  header: { fontSize: 28, fontWeight: '700', color: '#fff', marginTop: 16 },
  subtitle: { fontSize: 16, color: '#A0A0B0', marginBottom: 16 },
  section: { marginBottom: 20 },
  label: { fontSize: 14, fontWeight: '600', color: '#FF9500', marginBottom: 10 },
  nameDisplay: {
    backgroundColor: '#2a2a3e',
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    padding: 12,
    borderRadius: 12,
    textAlign: 'center',
  },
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
  gridContainer: { flexDirection: 'row', flexWrap: 'wrap' /* gap removed */ },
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
  horizontalScroll: { flexDirection: 'row', /* gap removed */ flexWrap: 'wrap' },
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
  moodGrid: { flexDirection: 'row', flexWrap: 'wrap' /* gap removed */ },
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
  createButton: { marginTop: 20 },
  gradient: { paddingVertical: 16, paddingHorizontal: 20, borderRadius: 12, alignItems: 'center' },
  createButtonText: { color: '#fff', fontSize: 18, fontWeight: '700' },
});
