import React from 'react';
import { View } from 'react-native';
import AvatarSelection from '../../src/screens/AvatarSelection';
import { useLocalSearchParams } from 'expo-router';
import { useNavigationAdapter } from '../../src/navigation/adapter';

export default function AvatarSelectionRoute() {
  const params = useLocalSearchParams();
  const navigation = useNavigationAdapter();

  return (
    <View style={{ flex: 1 }}>
      <AvatarSelection navigation={navigation} route={{ params }} />
    </View>
  );
}
