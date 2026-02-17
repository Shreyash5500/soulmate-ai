import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import React from 'react';

/*
 File Purpose:
 - Define the bottom tab layout used by the app's primary navigation.
 - Each `Tabs.Screen` maps to a file in this folder (expo-router route group).

 Used By:
 - Root app entry via expo-router. This layout provides the primary tab bar.

 Dependencies:
 - `@expo/vector-icons` for tab icons.
 - `expo-router` for `Tabs` and routing conventions.

 State Dependencies:
 - None directly. Tab active state is managed by `expo-router`.

 Navigation Dependencies:
 - Screen `name` values must match filenames under `app/(tabs)`.
 - `avatar-studio` must exist as `app/(tabs)/avatar-studio.tsx` for the Avatar tab to work.

 Risk Areas:
 - Renaming a `Tabs.Screen` `name` without creating the corresponding file will cause an "unmatched route" error.
 - Styling changes here affect all platforms' tab appearance.

 Last Modified: Automated comment pass — preserves existing logic and styles.
*/

/**
 * TabsLayout
 *
 * Returns the `Tabs` container used across the app. We intentionally keep
 * presentation-focused configuration here (colors, labels, icons) and avoid
 * embedding navigation logic or side-effects so this file remains stable.
 *
 * Notes on route groups:
 * - expo-router resolves a screen named `home-tab` to the file `app/(tabs)/home-tab.tsx`.
 * - Auth-related redirects live elsewhere; this file only declares visible tabs.
 */
export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#1a1a2e',
          borderTopColor: 'rgba(255, 149, 0, 0.2)',
          borderTopWidth: 1,
          paddingBottom: 8,
          paddingTop: 8,
          height: 60,
        },
        tabBarActiveTintColor: '#FF9500',
        tabBarInactiveTintColor: '#666',
        tabBarLabelStyle: {
          fontSize: 12,
          marginTop: 4,
        },
      }}
    >
      {/* Home tab: primary landing area for feed / content */}
      <Tabs.Screen
        name="home-tab"
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="home" size={size} color={color} />
          ),
        }}
      />

      {/* Chat tab: conversational interface */}
      <Tabs.Screen
        name="chat"
        options={{
          tabBarLabel: 'Chat',
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="chat" size={size} color={color} />
          ),
        }}
      />

      {/* Avatar Studio tab: single entry point for all avatar flows */}
      <Tabs.Screen
        name="avatar-studio"
        options={{
          tabBarLabel: 'Avatar',
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="account-circle" size={size} color={color} />
          ),
        }}
      />

      {/* Profile tab: user account and preferences */}
      <Tabs.Screen
        name="profile"
        options={{
          tabBarLabel: 'Profile',
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="account" size={size} color={color} />
          ),
        }}
      />

      {/* Settings tab: app-level settings */}
      <Tabs.Screen
        name="settings-tab"
        options={{
          tabBarLabel: 'Settings',
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="cog" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
