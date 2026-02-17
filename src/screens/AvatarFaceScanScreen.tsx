import { MaterialCommunityIcons } from '@expo/vector-icons';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useRef, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { avatarService } from '../services/avatarService';
import { avatarSyncManager } from '../services/avatarSyncManager';
import { useAuthStore } from '../store/authStore';
import { useAvatarStore } from '../store/avatarStore';

/*
 File Purpose:
 - Complete Face Scan to Avatar Generation flow
 - Integrates Expo Camera to capture user's face image
 - Processes captured image and generates avatar via avatarService
 - Stores generated avatar in avatarStore and queues for sync

 Responsibilities:
 - Request camera permissions
 - Display live camera preview with guidance overlay
 - Capture face image as base64
 - Process image and generate customized avatar
 - Store avatar locally using avatarStore
 - Queue avatar for backend sync
 - Handle errors gracefully with user-friendly messages

 State Management:
 - Uses Zustand stores (authStore, avatarStore)
 - Integrates with avatarService for image-based generation
 - Uses avatarSyncManager for backend sync queueing
*/

type ScreenState = 'setup' | 'camera' | 'processing' | 'preview' | 'error';

export default function AvatarFaceScanScreen({ navigation }: any) {
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<CameraView>(null);

  // Screen state management
  const [screenState, setScreenState] = useState<ScreenState>('setup');
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  // Store hooks
  const user = useAuthStore((s) => s.user);
  const setSelected = useAvatarStore((s) => s.setSelected);
  const addCachedAvatar = useAvatarStore((s) => s.addCachedAvatar);

  /**
   * Request camera permission
   */
  const handleRequestPermission = async () => {
    try {
      const result = await requestPermission();
      if (result.granted) {
        setScreenState('camera');
      } else {
        setError('Camera permission denied. Please enable it in settings.');
        setScreenState('error');
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to request permission';
      setError(message);
      setScreenState('error');
    }
  };

  /**
   * Capture image from camera
   */
  const handleCaptureImage = async () => {
    if (!cameraRef.current) {
      setError('Camera is not available');
      return;
    }

    try {
      setIsProcessing(true);
      const photo = await cameraRef.current.takePictureAsync({
        base64: true,
        quality: 0.8,
      });

      if (!photo.base64) {
        throw new Error('Failed to capture image');
      }

      // Store base64 data for preview and generation
      setCapturedImage(`data:image/jpeg;base64,${photo.base64}`);
      setScreenState('preview');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to capture image';
      setError(message);
      setScreenState('error');
    } finally {
      setIsProcessing(false);
    }
  };

  /**
   * Generate avatar from captured image
   */
  const handleGenerateAvatar = async () => {
    if (!capturedImage) {
      setError('No image captured');
      return;
    }

    try {
      setIsProcessing(true);
      setScreenState('processing');

      // Generate avatar from face image
      const generatedAvatar = await avatarService.generateAvatarFromFaceScan(capturedImage);

      // Convert to avatarStore format
      const avatar = {
        id: generatedAvatar.id,
        name: `Face Scan Avatar ${new Date().toLocaleDateString()}`,
        imageData: generatedAvatar.imageData,
        thumbnail: generatedAvatar.thumbnail,
        customization: generatedAvatar.customization,
        timestamp: generatedAvatar.timestamp,
        synced: false,
      };

      // Add to store and set as selected
      addCachedAvatar(avatar);
      setSelected(avatar);

      // Queue for backend sync if user is authenticated
      if (user?.token) {
        try {
          await avatarSyncManager.queueCreate(avatar, user.token);
        } catch (syncErr) {
          console.warn('Failed to queue avatar sync:', syncErr);
          // Don't fail the flow if sync fails - avatar is still stored locally
        }
      }

      // Success - navigate back
      Alert.alert(
        'Success! 🎉',
        'Your avatar has been created from your face scan!',
        [
          {
            text: 'View Avatar',
            onPress: () => {
              setIsProcessing(false);
              navigation.navigate('avatar-studio');
            },
          },
        ]
      );
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to generate avatar';
      setError(message);
      setScreenState('preview');
      setIsProcessing(false);
    }
  };

  /**
   * Retake photo
   */
  const handleRetakePhoto = () => {
    setCapturedImage(null);
    setError(null);
    setScreenState('camera');
  };

  /**
   * Handle error state
   */
  const handleErrorRetry = () => {
    setError(null);
    setScreenState('setup');
  };

  /**
   * SETUP SCREEN: Request permissions
   */
  if (screenState === 'setup') {
    return (
      <LinearGradient colors={['#0F0F1F', '#1a1a2e']} style={styles.container}>
        <ScrollView contentContainerStyle={styles.content}>
          {/* Header */}
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Text style={styles.backText}>← Back</Text>
          </TouchableOpacity>

          <View style={styles.headerContainer}>
            <MaterialCommunityIcons name="camera-enhance" size={40} color="#00D4FF" />
            <View style={{ marginLeft: 16 }}>
              <Text style={styles.header}>Face Scan Avatar</Text>
              <Text style={styles.subtitle}>AI-Powered Generation</Text>
            </View>
          </View>

          {/* Feature Cards */}
          <View style={styles.featureGrid}>
            <View style={styles.featureCard}>
              <MaterialCommunityIcons name="face-recognition" size={28} color="#00D4FF" />
              <Text style={styles.featureTitle}>Smart Detection</Text>
              <Text style={styles.featureDesc}>AI detects your facial features</Text>
            </View>

            <View style={styles.featureCard}>
              <MaterialCommunityIcons name="palette" size={28} color="#00D4FF" />
              <Text style={styles.featureTitle}>Auto Customize</Text>
              <Text style={styles.featureDesc}>Generates custom avatar settings</Text>
            </View>

            <View style={styles.featureCard}>
              <MaterialCommunityIcons name="shield-lock" size={28} color="#00D4FF" />
              <Text style={styles.featureTitle}>Privacy First</Text>
              <Text style={styles.featureDesc}>All processing is local</Text>
            </View>

            <View style={styles.featureCard}>
              <MaterialCommunityIcons name="lightning-bolt" size={28} color="#00D4FF" />
              <Text style={styles.featureTitle}>Instant Results</Text>
              <Text style={styles.featureDesc}>Get your avatar in seconds</Text>
            </View>
          </View>

          {/* Permission Status */}
          <View style={styles.permissionSection}>
            {!permission ? (
              <>
                <MaterialCommunityIcons name="information" size={24} color="#FF9500" />
                <Text style={styles.permissionText}>
                  We need access to your camera to scan your face and create a unique avatar.
                </Text>
              </>
            ) : permission.granted ? (
              <>
                <MaterialCommunityIcons name="check-circle" size={24} color="#00D4FF" />
                <Text style={styles.permissionText}>Camera permission granted!</Text>
              </>
            ) : (
              <>
                <MaterialCommunityIcons name="alert-circle" size={24} color="#FF6347" />
                <Text style={styles.permissionText}>
                  Camera permission is required to use this feature.
                </Text>
              </>
            )}
          </View>

          {/* Start Button */}
          <TouchableOpacity
            onPress={handleRequestPermission}
            style={styles.primaryButton}
          >
            <LinearGradient
              colors={['#00D4FF', '#0099CC']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.buttonGradient}
            >
              <MaterialCommunityIcons name="camera" size={24} color="#ffffff" />
              <Text style={styles.primaryButtonText}>Start Face Scan</Text>
            </LinearGradient>
          </TouchableOpacity>

          {/* Alternative */}
          <View style={styles.alternativeSection}>
            <Text style={styles.alternativeTitle}>Prefer to customize manually?</Text>
            <TouchableOpacity
              onPress={() => navigation.navigate('avatar-creator-3d')}
              style={styles.alternativeButton}
            >
              <LinearGradient
                colors={['#9370DB', '#7B5FB8']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.buttonGradient}
              >
                <MaterialCommunityIcons name="palette-advanced" size={20} color="#ffffff" />
                <Text style={styles.primaryButtonText}>Create 3D Avatar</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </LinearGradient>
    );
  }

  /**
   * CAMERA SCREEN: Live camera preview with capture button
   */
  if (screenState === 'camera') {
    if (!permission?.granted) {
      return (
        <LinearGradient colors={['#0F0F1F', '#1a1a2e']} style={styles.container}>
          <View style={styles.centerContent}>
            <Text style={styles.errorText}>Camera permission denied</Text>
            <TouchableOpacity
              onPress={() => {
                setScreenState('setup');
              }}
              style={styles.retryButton}
            >
              <Text style={styles.retryButtonText}>Go Back</Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>
      );
    }

    return (
      <View style={styles.cameraContainer}>
        <CameraView
          ref={cameraRef}
          facing="front"
          style={styles.camera}
        />

        {/* Guidance Overlay */}
        <View style={styles.guidanceOverlay}>
          {/* Top fade */}
          <LinearGradient
            colors={['rgba(0, 0, 0, 0.6)', 'transparent']}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 1 }}
            style={styles.topGradient}
          >
            <TouchableOpacity onPress={() => setScreenState('setup')} style={styles.topCloseButton}>
              <MaterialCommunityIcons name="close" size={28} color="#ffffff" />
            </TouchableOpacity>
          </LinearGradient>

          {/* Center alignment guide */}
          <View style={styles.centerGuide}>
            <MaterialCommunityIcons name="ellipse" size={200} color="rgba(0, 212, 255, 0.3)" />
            <Text style={styles.guidanceText}>Center your face in the circle</Text>
          </View>

          {/* Bottom controls */}
          <LinearGradient
            colors={['transparent', 'rgba(0, 0, 0, 0.6)']}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 1 }}
            style={styles.bottomGradient}
          >
            <TouchableOpacity
              onPress={handleCaptureImage}
              disabled={isProcessing}
              style={[styles.captureButton, isProcessing && styles.captureButtonDisabled]}
            >
              <View style={styles.captureButtonInner} />
            </TouchableOpacity>
            <Text style={styles.captureText}>
              {isProcessing ? 'Capturing...' : 'Tap to capture'}
            </Text>
          </LinearGradient>
        </View>
      </View>
    );
  }

  /**
   * PREVIEW SCREEN: Show captured image and confirm
   */
  if (screenState === 'preview' && capturedImage) {
    return (
      <LinearGradient colors={['#0F0F1F', '#1a1a2e']} style={styles.container}>
        <ScrollView contentContainerStyle={styles.previewContent}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Text style={styles.backText}>← Back</Text>
          </TouchableOpacity>

          <Text style={styles.previewTitle}>Your Captured Face</Text>

          {/* Image Preview */}
          <View style={styles.imagePreviewContainer}>
            <Image
              source={{ uri: capturedImage }}
              style={styles.previewImage}
            />
          </View>

          {/* Action Buttons */}
          <TouchableOpacity
            onPress={handleGenerateAvatar}
            disabled={isProcessing}
            style={styles.primaryButton}
          >
            <LinearGradient
              colors={['#00D4FF', '#0099CC']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={[styles.buttonGradient, isProcessing && styles.buttonDisabled]}
            >
              <MaterialCommunityIcons
                name={isProcessing ? 'loading' : 'magic-wand'}
                size={24}
                color="#ffffff"
              />
              <Text style={styles.primaryButtonText}>
                {isProcessing ? 'Generating Avatar...' : 'Generate Avatar'}
              </Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={handleRetakePhoto}
            disabled={isProcessing}
            style={styles.secondaryButton}
          >
            <LinearGradient
              colors={['#666666', '#444444']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={[styles.buttonGradient, isProcessing && styles.buttonDisabled]}
            >
              <MaterialCommunityIcons name="camera-retake" size={24} color="#ffffff" />
              <Text style={styles.primaryButtonText}>Retake Photo</Text>
            </LinearGradient>
          </TouchableOpacity>
        </ScrollView>
      </LinearGradient>
    );
  }

  /**
   * PROCESSING SCREEN: Show loading state
   */
  if (screenState === 'processing') {
    return (
      <LinearGradient colors={['#0F0F1F', '#1a1a2e']} style={styles.container}>
        <View style={styles.centerContent}>
          <ActivityIndicator size="large" color="#00D4FF" />
          <Text style={styles.processingText}>Creating your avatar...</Text>
          <Text style={styles.processingSubtext}>This may take a few moments</Text>
        </View>
      </LinearGradient>
    );
  }

  /**
   * ERROR SCREEN: Show error message
   */
  if (screenState === 'error') {
    return (
      <LinearGradient colors={['#0F0F1F', '#1a1a2e']} style={styles.container}>
        <View style={styles.centerContent}>
          <MaterialCommunityIcons name="alert-circle" size={60} color="#FF6347" />
          <Text style={styles.errorTitle}>Oops! Something went wrong</Text>
          <Text style={styles.errorMessage}>{error || 'Unknown error occurred'}</Text>

          <TouchableOpacity
            onPress={handleErrorRetry}
            style={styles.primaryButton}
          >
            <LinearGradient
              colors={['#FF9500', '#FF7200']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.buttonGradient}
            >
              <MaterialCommunityIcons name="reload" size={20} color="#ffffff" />
              <Text style={styles.primaryButtonText}>Try Again</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.cancelLink}>Go Back</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    );
  }

  return null;
}



const styles = StyleSheet.create({
  // Container
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingTop: 40,
  },
  previewContent: {
    padding: 20,
    paddingTop: 40,
    paddingBottom: 80,
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },

  // Camera
  cameraContainer: {
    flex: 1,
  },
  camera: {
    flex: 1,
  },
  guidanceOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'space-between',
  },
  topGradient: {
    height: 80,
    justifyContent: 'flex-start',
    paddingTop: 40,
    paddingHorizontal: 16,
  },
  topCloseButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  centerGuide: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  guidanceText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    marginTop: 16,
  },
  bottomGradient: {
    height: 180,
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: 40,
  },
  captureButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  captureButtonDisabled: {
    opacity: 0.5,
  },
  captureButtonInner: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#ffffff',
  },
  captureText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },

  // Header
  backButton: {
    marginBottom: 16,
  },
  backText: {
    color: '#FF9500',
    fontSize: 16,
    fontWeight: '600',
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
  },
  header: {
    fontSize: 28,
    fontWeight: '700',
    color: '#fff',
  },
  subtitle: {
    fontSize: 14,
    color: '#A0A0B0',
    marginTop: 2,
  },

  // Features
  featureGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 30,
  },
  featureCard: {
    width: '47%',
    backgroundColor: '#2a2a3e',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginRight: '6%',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(0, 212, 255, 0.2)',
  },
  featureTitle: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
    marginTop: 8,
  },
  featureDesc: {
    color: '#A0A0B0',
    fontSize: 12,
    marginTop: 4,
    textAlign: 'center',
  },

  // Permission
  permissionSection: {
    backgroundColor: 'rgba(0, 212, 255, 0.1)',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginBottom: 30,
    borderWidth: 1,
    borderColor: 'rgba(0, 212, 255, 0.3)',
  },
  permissionText: {
    color: '#A0A0B0',
    fontSize: 14,
    marginTop: 12,
    textAlign: 'center',
  },

  // Buttons
  primaryButton: {
    width: '100%',
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 16,
  },
  secondaryButton: {
    width: '100%',
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 16,
  },
  buttonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  primaryButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  retryButton: {
    marginTop: 20,
    paddingHorizontal: 32,
    paddingVertical: 12,
    backgroundColor: '#FF9500',
    borderRadius: 8,
  },
  retryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  cancelLink: {
    color: '#A0A0B0',
    fontSize: 14,
    marginTop: 16,
  },

  // Preview
  previewTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 20,
  },
  imagePreviewContainer: {
    backgroundColor: '#2a2a3e',
    borderRadius: 12,
    marginBottom: 30,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(0, 212, 255, 0.2)',
  },
  previewImage: {
    width: '100%',
    height: Dimensions.get('window').width - 40,
    resizeMode: 'cover',
  },

  // Processing
  processingText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
    marginTop: 20,
  },
  processingSubtext: {
    color: '#A0A0B0',
    fontSize: 14,
    marginTop: 8,
  },

  // Error
  errorTitle: {
    color: '#FF6347',
    fontSize: 22,
    fontWeight: '700',
    marginTop: 16,
  },
  errorMessage: {
    color: '#A0A0B0',
    fontSize: 14,
    marginTop: 12,
    textAlign: 'center',
  },
  errorText: {
    color: '#FF6347',
    fontSize: 16,
    fontWeight: '600',
  },

  // Alternative
  alternativeSection: {
    alignItems: 'center',
    marginTop: 20,
  },
  alternativeTitle: {
    color: '#b0b0b0',
    fontSize: 14,
    marginBottom: 12,
  },
  alternativeButton: {
    width: '100%',
    borderRadius: 12,
    overflow: 'hidden',
  },
});
