import { useRouter } from 'expo-router';
import { useCallback } from 'react';

// Map legacy screen names to expo-router paths
const NAME_TO_PATH: Record<string, string> = {
  Main: '/(tabs)/main',
  AvatarCreator: '/(tabs)/avatar-creator',
  PersonalitySetup: '/(tabs)/personality-setup',
  AvatarSelection: '/(tabs)/avatar-selection',
};

export function useNavigationAdapter() {
  const router = useRouter();

  const toPath = useCallback((name: string, params?: any) => {
    const path = NAME_TO_PATH[name] ?? name;
    if (!params) return path;
    // append params as query string using expo-router conventions
    const search = Object.keys(params)
      .map((k) => `${encodeURIComponent(k)}=${encodeURIComponent(String(params[k]))}`)
      .join('&');
    return `${path}${search ? `?${search}` : ''}`;
  }, []);

  return {
    navigate: (name: string, params?: any) => router.push(toPath(name, params) as any),
    replace: (name: string, params?: any) => router.replace(toPath(name, params) as any),
    goBack: () => router.back(),
  };
}

export default useNavigationAdapter;
