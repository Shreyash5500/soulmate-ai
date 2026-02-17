/**
 * AvatarSyncManager - Handles backend synchronization for avatars
 * Provides retry logic, error recovery, and offline support
 */

import { createAvatar, deleteAvatar, setAvatarAsPrimary, updateAvatar } from '../api/avatarApi';
import { Avatar, useAvatarStore } from '../store/avatarStore';

const SYNC_QUEUE_KEY = 'avatar_sync_queue';
const SYNC_CONFIG = {
  maxRetries: 3,
  retryDelayMs: 2000,
  batchSize: 5,
  syncIntervalMs: 30000, // 30 seconds
};

interface SyncQueueItem {
  id: string;
  action: 'create' | 'update' | 'delete' | 'setAsPrimary';
  avatar: Avatar;
  timestamp: number;
  attempts: number;
}

class AvatarSyncManagerImpl {
  private syncQueue: SyncQueueItem[] = [];
  private isSyncing = false;
  private syncTimer: NodeJS.Timeout | null = null;

  /**
   * Initialize sync manager and start periodic sync
   */
  async initialize(token: string) {
    try {
      // Load pending syncs from storage
      await this.loadQueue();
      
      // Start periodic sync
      this.startPeriodicSync(token);
      
      // Process any pending items immediately
      await this.processSyncQueue(token);
    } catch (error) {
      console.error('Failed to initialize avatar sync manager:', error);
    }
  }

  /**
   * Cleanup sync manager
   */
  cleanup() {
    if (this.syncTimer) {
      clearInterval(this.syncTimer);
      this.syncTimer = null;
    }
    this.isSyncing = false;
  }

  /**
   * Queue avatar creation for sync
   */
  async queueCreate(avatar: Avatar, token: string) {
    const item: SyncQueueItem = {
      id: avatar.id,
      action: 'create',
      avatar,
      timestamp: Date.now(),
      attempts: 0,
    };

    this.syncQueue.push(item);
    await this.saveQueue();

    // Try to sync immediately
    await this.processSyncQueue(token);
  }

  /**
   * Queue avatar update for sync
   */
  async queueUpdate(avatar: Avatar, token: string) {
    const existing = this.syncQueue.find((item) => item.id === avatar.id);
    if (existing) {
      existing.avatar = avatar;
      existing.timestamp = Date.now();
    } else {
      const item: SyncQueueItem = {
        id: avatar.id,
        action: 'update',
        avatar,
        timestamp: Date.now(),
        attempts: 0,
      };
      this.syncQueue.push(item);
    }

    await this.saveQueue();
    await this.processSyncQueue(token);
  }

  /**
   * Queue avatar deletion for sync
   */
  async queueDelete(avatarId: string, token: string) {
    const existing = this.syncQueue.find((item) => item.id === avatarId);
    if (existing) {
      existing.action = 'delete';
      existing.timestamp = Date.now();
    } else {
      const item: SyncQueueItem = {
        id: avatarId,
        action: 'delete',
        avatar: {} as Avatar,
        timestamp: Date.now(),
        attempts: 0,
      };
      this.syncQueue.push(item);
    }

    await this.saveQueue();
    await this.processSyncQueue(token);
  }

  /**
   * Get current sync queue status
   */
  getSyncStatus() {
    return {
      queueLength: this.syncQueue.length,
      isSyncing: this.isSyncing,
      pendingItems: this.syncQueue.map((item) => ({
        id: item.id,
        action: item.action,
        attempts: item.attempts,
      })),
    };
  }

  /**
   * Manually trigger sync
   */
  async triggerSync(token: string) {
    return this.processSyncQueue(token);
  }

  /**
   * Process all items in sync queue
   */
  private async processSyncQueue(token: string) {
    if (this.isSyncing || !token || this.syncQueue.length === 0) {
      return;
    }

    this.isSyncing = true;

    try {
      // Process in batches
      const batches = [];
      for (let i = 0; i < this.syncQueue.length; i += SYNC_CONFIG.batchSize) {
        batches.push(this.syncQueue.slice(i, i + SYNC_CONFIG.batchSize));
      }

      for (const batch of batches) {
        await Promise.all(batch.map((item) => this.syncItem(item, token)));
        await new Promise((resolve) => setTimeout(resolve, 500)); // Small delay between batches
      }

      // Remove successfully synced items
      this.syncQueue = this.syncQueue.filter((item) => item.attempts > 0 && item.attempts <= SYNC_CONFIG.maxRetries);
      await this.saveQueue();
    } catch (error) {
      console.error('Error processing sync queue:', error);
    } finally {
      this.isSyncing = false;
    }
  }

  /**
   * Sync individual item
   */
  private async syncItem(item: SyncQueueItem, token: string) {
    if (item.attempts >= SYNC_CONFIG.maxRetries) {
      console.warn(`Max retries reached for ${item.action} on avatar ${item.id}`);
      return;
    }

    try {
      const updateStore = useAvatarStore.getState().updateAvatarSync;

      switch (item.action) {
        case 'create':
          await createAvatar(
            token,
            item.avatar.customization || {},
            item.avatar.name,
            item.avatar.imageData
          );
          updateStore(item.id, true);
          break;

        case 'update':
          await updateAvatar(token, item.id, item.avatar);
          updateStore(item.id, true);
          break;

        case 'delete':
          await deleteAvatar(token, item.id);
          break;

        case 'setAsPrimary':
          await setAvatarAsPrimary(token, item.id);
          updateStore(item.id, true);
          break;
      }

      // Remove from queue on success
      const index = this.syncQueue.indexOf(item);
      if (index > -1) {
        this.syncQueue.splice(index, 1);
      }
    } catch (error) {
      item.attempts++;
      const delay = SYNC_CONFIG.retryDelayMs * Math.pow(2, item.attempts - 1);
      
      console.error(
        `Sync attempt ${item.attempts} failed for ${item.action} on avatar ${item.id}, retrying in ${delay}ms:`,
        error
      );

      // Retry after delay
      await new Promise((resolve) => setTimeout(resolve, delay));
    }
  }

  /**
   * Save sync queue to storage
   */
  private async saveQueue() {
    try {
      // In a real app, use AsyncStorage or similar
      // For now, keeping in memory
      console.debug('Queue saved:', this.syncQueue.length, 'items');
    } catch (error) {
      console.error('Failed to save sync queue:', error);
    }
  }

  /**
   * Load sync queue from storage
   */
  private async loadQueue() {
    try {
      // In a real app, use AsyncStorage to restore queue
      this.syncQueue = [];
      console.debug('Queue loaded');
    } catch (error) {
      console.error('Failed to load sync queue:', error);
    }
  }

  /**
   * Start periodic sync
   */
  private startPeriodicSync(token: string) {
    this.syncTimer = setInterval(
      () => {
        if (this.syncQueue.length > 0 && !this.isSyncing) {
          this.processSyncQueue(token);
        }
      },
      SYNC_CONFIG.syncIntervalMs
    ) as unknown as NodeJS.Timeout;
  }
}

export const avatarSyncManager = new AvatarSyncManagerImpl();
