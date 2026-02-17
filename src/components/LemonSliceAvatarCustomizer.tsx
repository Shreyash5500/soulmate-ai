import React, { useCallback, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    ScrollView,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import { avatarService } from '../services/avatarService';
import { AvatarCustomization, useAvatarStore } from '../store/avatarStore';
import AppText from './AppText';
import GlassCard from './GlassCard';
import PrimaryButton from './PrimaryButton';

interface LemonSliceAvatarCustomizerProps {
  onCustomizationComplete?: (customization: AvatarCustomization) => void;
  onCancel?: () => void;
  title?: string;
}

/**
 * Lemon Slice Avatar Customizer Component
 * Allows users to customize anime avatar appearance
 */
export default function LemonSliceAvatarCustomizer({
  onCustomizationComplete,
  onCancel,
  title = 'Create Your Avatar',
}: LemonSliceAvatarCustomizerProps) {
  const [customization, setCustomization] = useState<AvatarCustomization>({
    hairStyle: 'long',
    hairColor: '#000000',
    eyeStyle: 'big',
    eyeColor: '#0066FF',
    skinTone: '#FFDBAC',
    facialExpression: 'smile',
    outfit: 'casual',
    accessory: 'none',
    pose: 'neutral',
    background: 'gradient',
  });

  const [avatarName, setAvatarName] = useState('My Avatar');
  const [isGenerating, setIsGenerating] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [showAdvanced, setShowAdvanced] = useState(false);

  const addCachedAvatar = useAvatarStore((s) => s.addCachedAvatar);

  const handleCustomizationChange = useCallback(
    (key: keyof AvatarCustomization, value: string) => {
      setCustomization((prev) => ({
        ...prev,
        [key]: value,
      }));
    },
    []
  );

  const handleGeneratePreview = useCallback(async () => {
    if (!avatarName.trim()) {
      Alert.alert('Error', 'Please enter an avatar name');
      return;
    }

    setIsGenerating(true);
    try {
      const avatar = await avatarService.generateAvatar(customization);
      addCachedAvatar({
        id: avatar.id,
        name: avatarName,
        customization: avatar.customization,
        thumbnail: previewUrl || undefined,
        timestamp: avatar.timestamp,
        synced: false,
      });
      setPreviewUrl(avatar.imageData || null);
    } catch (error) {
      Alert.alert('Generation Failed', `${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setIsGenerating(false);
    }
  }, [avatarName, customization, previewUrl, addCachedAvatar]);

  const handleComplete = useCallback(() => {
    if (!avatarName.trim()) {
      Alert.alert('Error', 'Please enter an avatar name');
      return;
    }

    onCustomizationComplete?.(customization);
  }, [avatarName, customization, onCustomizationComplete]);

  // Hair Style Options
  const hairStyles = ['short', 'medium', 'long', 'curly', 'wavy', 'straight'];
  const eyeStyles = ['big', 'small', 'round', 'cat', 'fox', 'sleepy'];
  const facialExpressions = ['smile', 'neutral', 'surprised', 'angry', 'sad', 'happy'];
  const outfits = ['casual', 'school', 'formal', 'casual2', 'gothic'];
  const accessories = ['none', 'glasses', 'headband', 'hat', 'mask'];
  const poses = ['neutral', 'happy', 'thinking', 'wink', 'peace'];
  const backgrounds = ['gradient', 'solid', 'pattern', 'nature', 'urban'];

  const renderSelector = (
    label: string,
    options: string[],
    value: string,
    onSelect: (val: string) => void,
    colors?: boolean
  ) => (
    <View style={styles.selectorContainer}>
      <AppText variant="body" weight="medium" style={styles.selectorLabel}>
        {label}
      </AppText>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.optionsScroll}
      >
        {options.map((option) => (
          <TouchableOpacity
            key={option}
            style={[
              styles.option,
              value === option && styles.optionSelected,
              colors && { backgroundColor: option },
            ]}
            onPress={() => onSelect(option)}
          >
            <AppText
              variant="caption"
              style={[styles.optionText, value === option && styles.optionTextSelected]}
            >
              {option}
            </AppText>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <AppText variant="h2" weight="medium" style={styles.title}>
        {title}
      </AppText>

      {/* Avatar Name Input */}
      <GlassCard style={styles.card}>
        <AppText variant="body" weight="medium" style={styles.inputLabel}>
          Avatar Name
        </AppText>
        <TextInput
          style={styles.input}
          placeholder="Enter avatar name..."
          placeholderTextColor="#666"
          value={avatarName}
          onChangeText={setAvatarName}
          maxLength={50}
        />
      </GlassCard>

      {/* Customization Options */}
      <GlassCard style={styles.card}>
        {renderSelector(
          'Hair Style',
          hairStyles,
          customization.hairStyle || 'long',
          (val) => handleCustomizationChange('hairStyle', val)
        )}

        {renderSelector(
          'Hair Color',
          ['#000000', '#8B4513', '#FFD700', '#FF69B4', '#FFFFFF', '#FF0000'],
          customization.hairColor || '#000000',
          (val) => handleCustomizationChange('hairColor', val),
          true
        )}

        {renderSelector(
          'Eye Style',
          eyeStyles,
          customization.eyeStyle || 'big',
          (val) => handleCustomizationChange('eyeStyle', val)
        )}

        {renderSelector(
          'Eye Color',
          ['#0066FF', '#00AA00', '#FF6600', '#9933FF', '#FFCC00', '#FF3366'],
          customization.eyeColor || '#0066FF',
          (val) => handleCustomizationChange('eyeColor', val),
          true
        )}

        {renderSelector(
          'Skin Tone',
          ['#FFDBAC', '#E8B4A0', '#D49A8E', '#C88C7C', '#A0826D', '#8B7355'],
          customization.skinTone || '#FFDBAC',
          (val) => handleCustomizationChange('skinTone', val),
          true
        )}

        {renderSelector(
          'Facial Expression',
          facialExpressions,
          customization.facialExpression || 'smile',
          (val) => handleCustomizationChange('facialExpression', val)
        )}

        {renderSelector(
          'Outfit',
          outfits,
          customization.outfit || 'casual',
          (val) => handleCustomizationChange('outfit', val)
        )}

        {renderSelector(
          'Accessory',
          accessories,
          customization.accessory || 'none',
          (val) => handleCustomizationChange('accessory', val)
        )}

        {/* Advanced Options */}
        <TouchableOpacity
          style={styles.advancedToggle}
          onPress={() => setShowAdvanced(!showAdvanced)}
        >
          <AppText variant="caption" style={styles.advancedToggleText}>
            {showAdvanced ? '▼' : '▶'} Advanced Options
          </AppText>
        </TouchableOpacity>

        {showAdvanced && (
          <>
            {renderSelector(
              'Pose',
              poses,
              customization.pose || 'neutral',
              (val) => handleCustomizationChange('pose', val)
            )}

            {renderSelector(
              'Background',
              backgrounds,
              customization.background || 'gradient',
              (val) => handleCustomizationChange('background', val)
            )}
          </>
        )}
      </GlassCard>

      {/* Action Buttons */}
      <GlassCard style={styles.actionCard}>
        <PrimaryButton
          title={isGenerating ? 'Generating...' : 'Generate Preview'}
          onPress={isGenerating ? undefined : handleGeneratePreview}
        />
        {isGenerating && <ActivityIndicator size="small" color="#fff" style={{ marginTop: 10 }} />}

        {previewUrl && (
          <AppText variant="caption" style={styles.previewLabel}>
            ✓ Preview generated
          </AppText>
        )}

        <TouchableOpacity
          style={[styles.completeButton, !previewUrl && styles.completeButtonDisabled]}
          onPress={handleComplete}
          disabled={!previewUrl}
        >
          <AppText variant="body" weight="medium" style={styles.completeButtonText}>
            Continue
          </AppText>
        </TouchableOpacity>

        {onCancel && (
          <TouchableOpacity style={styles.cancelButton} onPress={onCancel}>
            <AppText variant="body" weight="medium" style={styles.cancelButtonText}>
              Cancel
            </AppText>
          </TouchableOpacity>
        )}
      </GlassCard>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  content: {
    paddingHorizontal: 12,
    paddingVertical: 16,
    paddingBottom: 40,
  },
  title: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 16,
    textAlign: 'center',
  },
  card: {
    marginBottom: 16,
    padding: 16,
  },
  inputLabel: {
    color: '#A0A0B0',
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  input: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 8,
    padding: 12,
    color: '#fff',
    fontSize: 14,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  selectorContainer: {
    marginBottom: 16,
  },
  selectorLabel: {
    color: '#A0A0B0',
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  optionsScroll: {
    paddingHorizontal: 0,
    paddingVertical: 4,
  },
  option: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.1)',
    marginRight: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  optionSelected: {
    borderColor: '#00D9FF',
    backgroundColor: 'rgba(0,217,255,0.1)',
  },
  optionText: {
    color: '#A0A0B0',
    fontSize: 11,
    fontWeight: '500',
  },
  optionTextSelected: {
    color: '#00D9FF',
    fontWeight: '600',
  },
  advancedToggle: {
    paddingVertical: 12,
    paddingHorizontal: 0,
  },
  advancedToggleText: {
    color: '#00D9FF',
    fontSize: 12,
    fontWeight: '600',
  },
  actionCard: {
    marginBottom: 24,
    padding: 16,
  },
  previewLabel: {
    color: '#00FF88',
    marginTop: 12,
    textAlign: 'center',
    fontWeight: '600',
  },
  completeButton: {
    marginTop: 12,
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 10,
    backgroundColor: 'rgba(0,217,255,0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  completeButtonDisabled: {
    opacity: 0.4,
  },
  completeButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
  },
  cancelButton: {
    marginTop: 8,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cancelButtonText: {
    color: '#A0A0B0',
    fontWeight: '600',
    fontSize: 14,
  },
});
