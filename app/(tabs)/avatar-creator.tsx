import React from 'react';
import { View } from 'react-native';
import AvatarCreatorScreen from '../../src/screens/AvatarCreatorScreen';
import { useLocalSearchParams } from 'expo-router';
import { useNavigationAdapter } from '../../src/navigation/adapter';

export default function AvatarCreatorRoute() {
  const params = useLocalSearchParams();
  const navigation = useNavigationAdapter();

  return (
    <View style={{ flex: 1 }}>
      <AvatarCreatorScreen navigation={navigation} route={{ params }} />
    </View>
  );
}
