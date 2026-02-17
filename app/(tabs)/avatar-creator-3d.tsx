import React from 'react';
import { View } from 'react-native';
import { useNavigationAdapter } from '../../src/navigation/adapter';
import Avatar3DCreatorScreen from '../../src/screens/Avatar3DCreatorScreen';

export default function Avatar3DCreatorRoute() {
  const navigation = useNavigationAdapter();

  return (
    <View style={{ flex: 1 }}>
      <Avatar3DCreatorScreen navigation={navigation} />
    </View>
  );
}
