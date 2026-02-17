/**
 * AvatarService - Wrapper for Lemon Slice anime avatar generation
 * Handles avatar creation, customization, and persistence
 *
 * Responsibilities:
 * - Provide a stable API for generating avatars (currently a stubbed
 *   generator, intended for Lemon Slice SDK integration later).
 * - Cache generated avatars to the local filesystem for offline access.
 * - Maintain a lightweight index and history for quick listing.
 *
 * Usage notes:
 * - Methods are async and should be awaited by callers. Network or FS
 *   failures are caught and logged; callers should inspect returns where
 *   appropriate.
 */

import * as FileSystem from 'expo-file-system/legacy';

// Use app's document directory for avatar storage
const DOCUMENT_DIR = (FileSystem as any).documentDirectory || '';
const CACHE_DIR = DOCUMENT_DIR ? DOCUMENT_DIR + 'avatars/' : '';
const CACHE_INDEX_FILE = DOCUMENT_DIR ? DOCUMENT_DIR + 'avatar_cache.json' : '';
const AVATAR_HISTORY_FILE = DOCUMENT_DIR ? DOCUMENT_DIR + 'avatar_history.json' : '';

// Avatar customization options (kept permissive to allow future keys)
export interface AvatarCustomization {
  hairStyle?: string;
  hairColor?: string;
  eyeStyle?: string;
  eyeColor?: string;
  skinTone?: string;
  facialExpression?: string;
  outfit?: string;
  accessory?: string;
  pose?: string;
  background?: string;
  [key: string]: string | undefined;
}

export interface GeneratedAvatar {
  id: string;
  customization: AvatarCustomization;
  imageUrl?: string;
  imageData?: string; // base64 or local path
  glbUrl?: string;
  thumbnail?: string;
  timestamp: number;
  sync?: {
    synced: boolean;
    syncedAt?: number;
    error?: string;
  };
}

class AvatarServiceImpl {
  private cacheInitialized = false;

  /**
   * Initialize cache directory
   * - Idempotent: safe to call multiple times.
   */
  async initialize() {
    if (this.cacheInitialized) return;
    try {
      const exists = await FileSystem.getInfoAsync(CACHE_DIR);
      if (!exists.exists) {
        await FileSystem.makeDirectoryAsync(CACHE_DIR, { intermediates: true });
      }
      this.cacheInitialized = true;
    } catch (error) {
      console.warn('Failed to initialize avatar cache:', error);
    }
  }

  /**
   * Generate avatar using Lemon Slice customization options
   *
   * NOTE: This currently returns a stubbed `GeneratedAvatar`. Integration
   * with the Lemon Slice SDK or remote generator should replace the TODO.
   */
  async generateAvatar(customization: AvatarCustomization): Promise<GeneratedAvatar> {
    try {
      const id = `avatar_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

      // TODO: Integrate with actual Lemon Slice SDK
      // Example: const result = await LemonSlice.generate(customization);

      const avatar: GeneratedAvatar = {
        id,
        customization,
        timestamp: Date.now(),
        sync: {
          synced: false,
          error: undefined,
        },
      };

      // Cache locally for quick access; callers may also call `addToHistory`.
      await this.cacheAvatar(avatar);
      return avatar;
    } catch (error) {
      console.error('Avatar generation failed:', error);
      throw new Error(
        `Avatar generation failed: ${error instanceof Error ? error.message : 'Unknown error'}`
      );
    }
  }

  /**
   * Generate avatar from captured face image
   * 
   * This function:
   * 1. Takes base64 or file URI image data from face scan
   * 2. Generates a random avatar customization based on face data
   * 3. Creates an avatar with the image as thumbnail
   * 4. Caches it locally for offline access
   * 
   * @param imageData - Base64 string or file URI of captured face image
   * @returns GeneratedAvatar with image data and customization
   */
  async generateAvatarFromFaceScan(imageData: string): Promise<GeneratedAvatar> {
    try {
      const id = `avatar_facescan_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

      // Generate random customization based on image
      // In production, this would use ML Kit or vision API to extract facial features
      const customization = this.generateCustomizationFromFaceData(imageData);

      const avatar: GeneratedAvatar = {
        id,
        customization,
        imageData, // Store base64 or URI for preview
        thumbnail: imageData, // Use the image as thumbnail
        timestamp: Date.now(),
        sync: {
          synced: false,
          error: undefined,
        },
      };

      // Cache locally for quick access
      await this.cacheAvatar(avatar);
      return avatar;
    } catch (error) {
      console.error('Avatar generation from face scan failed:', error);
      throw new Error(
        `Face scan avatar generation failed: ${error instanceof Error ? error.message : 'Unknown error'}`
      );
    }
  }

  /**
   * Generate random avatar customization attributes
   * 
   * In production, this would analyze facial features from the image data
   * and map them to avatar customization options. For now, it generates
   * random attributes for demo purposes.
   * 
   * @param imageData - The image data (unused in current implementation)
   * @returns AvatarCustomization object
   */
  private generateCustomizationFromFaceData(imageData: string): AvatarCustomization {
    const hairStyles = ['short', 'medium', 'long', 'curly', 'straight', 'wavy'];
    const hairColors = ['#000000', '#8B4513', '#FFD700', '#FF6347', '#FF1493'];
    const eyeStyles = ['round', 'almond', 'wide', 'narrow'];
    const eyeColors = ['#0066FF', '#8B4513', '#228B22', '#000000'];
    const skinTones = ['#FDBCB4', '#D4A574', '#B86C57', '#8B4513', '#654321'];
    const expressions = ['happy', 'neutral', 'excited', 'calm'];
    const outfits = ['casual', 'formal', 'sporty', 'artistic'];
    const accessories = ['glasses', 'headphones', 'hat', 'none'];
    const poses = ['front', 'slight-turn', 'three-quarter'];

    return {
      hairStyle: hairStyles[Math.floor(Math.random() * hairStyles.length)],
      hairColor: hairColors[Math.floor(Math.random() * hairColors.length)],
      eyeStyle: eyeStyles[Math.floor(Math.random() * eyeStyles.length)],
      eyeColor: eyeColors[Math.floor(Math.random() * eyeColors.length)],
      skinTone: skinTones[Math.floor(Math.random() * skinTones.length)],
      facialExpression: expressions[Math.floor(Math.random() * expressions.length)],
      outfit: outfits[Math.floor(Math.random() * outfits.length)],
      accessory: accessories[Math.floor(Math.random() * accessories.length)],
      pose: poses[Math.floor(Math.random() * poses.length)],
      background: 'studio',
    };
  }

  /**
   * Cache avatar locally for fast access
   * - Writes avatar JSON to a file and updates the index file.
   */
  async cacheAvatar(avatar: GeneratedAvatar): Promise<void> {
    try {
      await this.initialize();
      const filename = `${avatar.id}.json`;
      const filePath = CACHE_DIR + filename;

      await FileSystem.writeAsStringAsync(filePath, JSON.stringify(avatar));

      // Update cache index
      const cache = await this.getCacheIndex();
      cache[avatar.id] = {
        filename,
        timestamp: avatar.timestamp,
        customization: avatar.customization,
      };
      await FileSystem.writeAsStringAsync(CACHE_INDEX_FILE, JSON.stringify(cache));
    } catch (error) {
      console.error('Failed to cache avatar:', error);
    }
  }

  /**
   * Get cached avatar by ID
   */
  async getCachedAvatar(id: string): Promise<GeneratedAvatar | null> {
    try {
      await this.initialize();
      const cache = await this.getCacheIndex();
      const entry = cache[id];

      if (!entry) return null;

      const filePath = CACHE_DIR + entry.filename;

      // Check if avatar file exists before reading
      const fileInfo = await FileSystem.getInfoAsync(filePath);
      if (!fileInfo.exists) {
        console.warn(`Avatar file not found: ${filePath}`);
        return null;
      }

      const data = await FileSystem.readAsStringAsync(filePath);
      return JSON.parse(data);
    } catch (error) {
      console.error('Failed to get cached avatar:', error);
      return null;
    }
  }

  /**
   * Get all cached avatars
   */
  async getAllCachedAvatars(): Promise<GeneratedAvatar[]> {
    try {
      await this.initialize();
      const cache = await this.getCacheIndex();
      const avatars: GeneratedAvatar[] = [];

      for (const [id] of Object.entries(cache)) {
        const avatar = await this.getCachedAvatar(id);
        if (avatar) avatars.push(avatar);
      }

      return avatars.sort((a, b) => b.timestamp - a.timestamp);
    } catch (error) {
      console.error('Failed to get cached avatars:', error);
      return [];
    }
  }

  /**
   * Delete cached avatar
   */
  async deleteCachedAvatar(id: string): Promise<void> {
    try {
      await this.initialize();
      const cache = await this.getCacheIndex();
      const entry = cache[id];

      if (entry) {
        const filePath = CACHE_DIR + entry.filename;
        await FileSystem.deleteAsync(filePath, { idempotent: true });

        delete cache[id];
        await FileSystem.writeAsStringAsync(CACHE_INDEX_FILE, JSON.stringify(cache));
      }
    } catch (error) {
      console.error('Failed to delete cached avatar:', error);
    }
  }

  /**
   * Clear all cached avatars
   */
  async clearCache(): Promise<void> {
    try {
      await this.initialize();
      await FileSystem.deleteAsync(CACHE_DIR, { idempotent: true });
      await FileSystem.deleteAsync(CACHE_INDEX_FILE, { idempotent: true });
      await FileSystem.deleteAsync(AVATAR_HISTORY_FILE, { idempotent: true });
      this.cacheInitialized = false;
    } catch (error) {
      console.error('Failed to clear cache:', error);
    }
  }

  /**
   * Get cache index from file system
   */
  private async getCacheIndex(): Promise<Record<string, any>> {
    try {
      // Check if cache index file exists
      const fileInfo = await FileSystem.getInfoAsync(CACHE_INDEX_FILE);
      if (!fileInfo.exists) {
        // Create cache index with empty object if it doesn't exist
        await FileSystem.writeAsStringAsync(CACHE_INDEX_FILE, '{}');
        return {};
      }

      const data = await FileSystem.readAsStringAsync(CACHE_INDEX_FILE);
      return JSON.parse(data);
    } catch (error) {
      console.error('Failed to read cache index:', error);
      return {};
    }
  }

  /**
   * Save to avatar history for quick access
   */
  async addToHistory(avatar: GeneratedAvatar): Promise<void> {
    try {
      const history = await this.getHistory();
      history.unshift(avatar.id);
      // Keep last 20 avatars
      const limited = history.slice(0, 20);
      await FileSystem.writeAsStringAsync(AVATAR_HISTORY_FILE, JSON.stringify(limited));
    } catch (error) {
      console.error('Failed to save to history:', error);
    }
  }

  /**
   * Get avatar history
   */
  async getHistory(): Promise<string[]> {
    try {
      // Check if history file exists
      const fileInfo = await FileSystem.getInfoAsync(AVATAR_HISTORY_FILE);
      if (!fileInfo.exists) {
        // Create history file with empty array if it doesn't exist
        await FileSystem.writeAsStringAsync(AVATAR_HISTORY_FILE, '[]');
        return [];
      }

      const data = await FileSystem.readAsStringAsync(AVATAR_HISTORY_FILE);
      return JSON.parse(data);
    } catch (error) {
      console.error('Failed to get history:', error);
      return [];
    }
  }

  /**
   * Estimate memory usage of cached avatars
   */
  async getMemoryUsage(): Promise<number> {
    try {
      await this.initialize();
      const files = await FileSystem.readDirectoryAsync(CACHE_DIR);
      let total = 0;

      for (const file of files) {
        const info = await FileSystem.getInfoAsync(CACHE_DIR + file);
        if (info.exists && !info.isDirectory && 'size' in info) {
          total += (info as any).size || 0;
        }
      }

      return total;
    } catch (error) {
      console.error('Failed to calculate memory usage:', error);
      return 0;
    }
  }
}

export const avatarService = new AvatarServiceImpl();
