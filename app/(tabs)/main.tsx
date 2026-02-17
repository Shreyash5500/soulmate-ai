import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { View } from 'react-native';
import { useNavigationAdapter } from '../../src/navigation/adapter';
import MainScreen from '../../src/screens/MainScreen';

export default function MainRoute() {
  const params = useLocalSearchParams();
  const navigation = useNavigationAdapter();

  // Render the legacy screen and inject a `navigation` prop compatible object
  return (
    <View style={{ flex: 1 }}>
      <MainScreen {...({ navigation, route: { params } } as any)} />
    </View>
  );
}
