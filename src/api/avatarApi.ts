import { API_BASE_URL } from '../config';
import { Avatar, AvatarCustomization } from '../store/avatarStore';

// Retry configuration
const RETRY_CONFIG = {
  maxAttempts: 3,
  initialDelayMs: 1000,
  backoffMultiplier: 2,
};

// Fetch wrapper that supports timeout via AbortController
async function fetchWithTimeout(input: RequestInfo | URL, init?: RequestInit, timeoutMs = 10000) {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const merged: RequestInit = { ...(init || {}), signal: controller.signal };
    const res = await fetch(input, merged);
    return res;
  } finally {
    clearTimeout(id);
  }
}

/**
 * Fetch user's avatars with retry logic
 */
export async function fetchMyAvatars(token?: string, attempt = 1): Promise<Avatar[]> {
  const headers: HeadersInit = { 'Content-Type': 'application/json' };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  try {
    const res = await fetchWithTimeout(`${API_BASE_URL}/avatars/me`, { 
      headers,
    }, 10000);
    
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    return validateAvatars(json.avatars || []);
  } catch (error) {
    if (attempt < RETRY_CONFIG.maxAttempts) {
      const delay = RETRY_CONFIG.initialDelayMs * Math.pow(RETRY_CONFIG.backoffMultiplier, attempt - 1);
      await new Promise(resolve => setTimeout(resolve, delay));
      return fetchMyAvatars(token, attempt + 1);
    }
    console.error('Failed to fetch avatars after retries:', error);
    throw error;
  }
}

/**
 * Fetch avatars for a specific user
 */
export async function fetchAvatarsForUser(userId: string, attempt = 1): Promise<Avatar[]> {
  try {
    const res = await fetchWithTimeout(`${API_BASE_URL}/avatars/${encodeURIComponent(userId)}`, {}, 10000);
    
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    return validateAvatars(json.avatars || []);
  } catch (error) {
    if (attempt < RETRY_CONFIG.maxAttempts) {
      const delay = RETRY_CONFIG.initialDelayMs * Math.pow(RETRY_CONFIG.backoffMultiplier, attempt - 1);
      await new Promise(resolve => setTimeout(resolve, delay));
      return fetchAvatarsForUser(userId, attempt + 1);
    }
    console.error('Failed to fetch user avatars after retries:', error);
    throw error;
  }
}

/**
 * Create new avatar with Lemon Slice customization
 */
export async function createAvatar(
  token: string,
  customization: AvatarCustomization,
  name: string,
  imageData?: string,
  attempt = 1
): Promise<Avatar> {
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`,
  };

  const body = JSON.stringify({
    name,
    customization,
    imageData,
    timestamp: Date.now(),
  });

  try {
    const res = await fetchWithTimeout(`${API_BASE_URL}/avatars`, {
      method: 'POST',
      headers,
      body,
    }, 10000);

    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    return validateAvatar(json.avatar);
  } catch (error) {
    if (attempt < RETRY_CONFIG.maxAttempts) {
      const delay = RETRY_CONFIG.initialDelayMs * Math.pow(RETRY_CONFIG.backoffMultiplier, attempt - 1);
      await new Promise(resolve => setTimeout(resolve, delay));
      return createAvatar(token, customization, name, imageData, attempt + 1);
    }
    console.error('Failed to create avatar after retries:', error);
    throw error;
  }
}

/**
 * Update avatar customization
 */
export async function updateAvatar(
  token: string,
  avatarId: string,
  updates: Partial<Avatar>,
  attempt = 1
): Promise<Avatar> {
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`,
  };

  try {
    const res = await fetchWithTimeout(`${API_BASE_URL}/avatars/${encodeURIComponent(avatarId)}`, {
      method: 'PATCH',
      headers,
      body: JSON.stringify(updates),
    }, 10000);

    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    return validateAvatar(json.avatar);
  } catch (error) {
    if (attempt < RETRY_CONFIG.maxAttempts) {
      const delay = RETRY_CONFIG.initialDelayMs * Math.pow(RETRY_CONFIG.backoffMultiplier, attempt - 1);
      await new Promise(resolve => setTimeout(resolve, delay));
      return updateAvatar(token, avatarId, updates, attempt + 1);
    }
    console.error('Failed to update avatar after retries:', error);
    throw error;
  }
}

/**
 * Delete avatar
 */
export async function deleteAvatar(
  token: string,
  avatarId: string,
  attempt = 1
): Promise<void> {
  const headers: HeadersInit = {
    'Authorization': `Bearer ${token}`,
  };

  try {
    const res = await fetchWithTimeout(`${API_BASE_URL}/avatars/${encodeURIComponent(avatarId)}`, {
      method: 'DELETE',
      headers,
    }, 10000);

    if (!res.ok) throw new Error(`HTTP ${res.status}`);
  } catch (error) {
    if (attempt < RETRY_CONFIG.maxAttempts) {
      const delay = RETRY_CONFIG.initialDelayMs * Math.pow(RETRY_CONFIG.backoffMultiplier, attempt - 1);
      await new Promise(resolve => setTimeout(resolve, delay));
      return deleteAvatar(token, avatarId, attempt + 1);
    }
    console.error('Failed to delete avatar after retries:', error);
    throw error;
  }
}

/**
 * Set avatar as primary/selected
 */
export async function setAvatarAsPrimary(
  token: string,
  avatarId: string,
  attempt = 1
): Promise<Avatar> {
  return updateAvatar(token, avatarId, { selected: true }, attempt);
}

/**
 * Validate single avatar
 */
function validateAvatar(avatar: any): Avatar {
  if (!avatar?.id || !avatar?.name) {
    throw new Error('Invalid avatar: missing required fields');
  }

  // Sanitize customization data
  const customization = avatar.customization || {};
  const sanitized: Record<string, string> = {};

  for (const [key, value] of Object.entries(customization)) {
    if (typeof value === 'string' && value.length < 100) {
      sanitized[key] = value;
    }
  }

  return {
    id: String(avatar.id),
    name: String(avatar.name).slice(0, 50),
    glb: avatar.glb ? String(avatar.glb) : undefined,
    thumbnail: avatar.thumbnail ? String(avatar.thumbnail) : undefined,
    customization: sanitized,
    imageUrl: avatar.imageUrl ? String(avatar.imageUrl) : undefined,
    timestamp: avatar.timestamp || Date.now(),
    synced: true,
  };
}

/**
 * Validate array of avatars
 */
function validateAvatars(avatars: any[]): Avatar[] {
  if (!Array.isArray(avatars)) return [];
  return avatars.map(a => {
    try {
      return validateAvatar(a);
    } catch (e) {
      console.warn('Invalid avatar skipped:', e);
      return null;
    }
  }).filter((a): a is Avatar => a !== null);
}
