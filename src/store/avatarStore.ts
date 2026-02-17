import { create } from 'zustand';

/*
 File Purpose:
 - Manage local avatar state including the currently selected avatar and a
   small cache of created avatars. The store provides simple sync metadata
   to coordinate with backend persistence (e.g., Firebase storage).

 Used By:
 - Avatar creator screens, collections, and sync/background upload logic.

 Dependencies:
 - `zustand` for the store implementation.

 State Shape Explanation:
 - `selected`: The avatar currently being edited or previewed.
 - `cachedAvatars`: A bounded list of recent avatars (newest first). The UI
    renders thumbnails from this array.
 - `loading`: Simple boolean used to indicate in-flight operations.
 - `error`: Human-readable error message for UI display.

 Actions (mutation flow):
 - `setSelected`: Replace the currently selected avatar.
 - `setCachedAvatars`: Bulk set the cached avatars (e.g., from a sync).
 - `addCachedAvatar`: Prepend a new avatar, capped to 20 entries to avoid
    excessive memory usage.
 - `removeCachedAvatar`: Remove a cached avatar by id.
 - `updateAvatarSync`: Update sync metadata for an avatar and mirror that
    update into `selected` if it matches the id.
 - `clear`: Reset store to initial state.

 Risk Areas:
 - Keep the cached list small to avoid excessive memory on low-end devices.
 - Avoid mutating avatars directly; always use the provided actions to ensure
   UI reactivity.
*/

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

export type Avatar = {
  id: string;
  name: string;
  glb?: string; // Optional GLB for 3D avatar
  thumbnail?: string; // Low-res preview
  customization?: AvatarCustomization;
  imageUrl?: string; // Remote URL if synced
  imageData?: string; // Base64 or data URL for inline preview
  timestamp?: number;
  synced?: boolean; // Has this avatar been uploaded/synced
  syncError?: string; // Any sync-related error message
  selected?: boolean;
};

type AvatarState = {
  selected: Avatar | null;
  cachedAvatars: Avatar[];
  loading: boolean;
  error: string | null;

  // Actions
  setSelected: (a: Avatar) => void;
  setCachedAvatars: (avatars: Avatar[]) => void;
  addCachedAvatar: (a: Avatar) => void;
  removeCachedAvatar: (id: string) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  updateAvatarSync: (id: string, synced: boolean, error?: string) => void;
  clear: () => void;
};

/**
 * `useAvatarStore`
 *
 * The store intentionally keeps logic minimal: higher-level services (e.g.,
 * `avatarSyncManager`) should orchestrate network calls and call into the
 * store to reflect results. This separation keeps business logic testable
 * and UI code simple.
 */
export const useAvatarStore = create<AvatarState>((set, get) => ({
  selected: null,
  cachedAvatars: [],
  loading: false,
  error: null,

  setSelected: (a) => set({ selected: a }),

  setCachedAvatars: (avatars) => set({ cachedAvatars: avatars }),

  addCachedAvatar: (a) => {
    const current = get().cachedAvatars;
    const exists = current.find((av) => av.id === a.id);
    if (!exists) {
      // Keep cache bounded to 20 entries to limit memory usage on device.
      set({ cachedAvatars: [a, ...current.slice(0, 19)] });
    }
  },

  removeCachedAvatar: (id) => {
    set({
      cachedAvatars: get().cachedAvatars.filter((a) => a.id !== id),
    });
  },

  setLoading: (loading) => set({ loading }),

  setError: (error) => set({ error }),

  updateAvatarSync: (id, synced, error) => {
    const updated = get().cachedAvatars.map((a) =>
      a.id === id ? { ...a, synced, syncError: error } : a
    );
    set({ cachedAvatars: updated });

    // Mirror sync status into `selected` if it refers to the same id. This
    // helps UI show the current avatar's sync status without extra lookups.
    if (get().selected?.id === id) {
      set({
        selected: {
          ...get().selected!,
          synced,
          syncError: error,
        },
      });
    }
  },

  clear: () =>
    set({
      selected: null,
      cachedAvatars: [],
      loading: false,
      error: null,
    }),
}));
