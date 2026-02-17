import React from 'react';
import { View } from 'react-native';
import { useNavigationAdapter } from '../../src/navigation/adapter';
import AvatarFaceScanScreen from '../../src/screens/AvatarFaceScanScreen';

export default function AvatarFaceScanRoute() {
  const navigation = useNavigationAdapter();

  return (
    <View style={{ flex: 1 }}>
      <AvatarFaceScanScreen navigation={navigation} />
    </View>
  );
}
