/**
 * Application Configuration
 * Load from environment variables for production
 */

// API Base URL - Load from environment variables
// Default to localhost for development
const getApiBaseUrl = (): string => {
  const envUrl = process.env.EXPO_PUBLIC_API_BASE_URL;
  
  if (envUrl && envUrl !== 'http://localhost:3000') {
    // Use environment variable if it's set and not the default
    return envUrl;
  }

  // Default to localhost for development (WARNING in production)
  const isDevelopment = !process.env.NODE_ENV || process.env.NODE_ENV === 'development';
  
  if (!isDevelopment && (!envUrl || envUrl === 'http://localhost:3000')) {
    console.error('❌ API_BASE_URL not configured for production! Check .env.production');
  }

  return envUrl || 'http://localhost:3000';
};

export const API_BASE_URL = getApiBaseUrl();

/**
 * API Request Configuration
 */
export const API_CONFIG = {
  TIMEOUT_MS: 10000, // 10 second timeout for API calls
  RETRY_ATTEMPTS: 3,
  RETRY_DELAY_MS: 1000,
} as const;

/**
 * Feature Flags
 */
export const FEATURE_FLAGS = {
  ENABLE_ANALYTICS: process.env.EXPO_PUBLIC_ENABLE_ANALYTICS === 'true',
  ENABLE_CRASH_REPORTING: process.env.EXPO_PUBLIC_ENABLE_CRASH_REPORTING === 'true',
  ENABLE_AVATAR_GENERATION: process.env.EXPO_PUBLIC_ENABLE_AVATAR_GENERATION !== 'false',
  MAX_AVATARS: parseInt(process.env.EXPO_PUBLIC_MAX_AVATARS || '20', 10),
} as const;

/**
 * App Metadata
 */
export const APP_NAME = 'Soulmate AI';
