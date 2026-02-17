import React from 'react';
import { View } from 'react-native';
import PersonalitySetup from '../../src/screens/PersonalitySetup';
import { useLocalSearchParams } from 'expo-router';
import { useNavigationAdapter } from '../../src/navigation/adapter';

export default function PersonalitySetupRoute() {
  const params = useLocalSearchParams();
  const navigation = useNavigationAdapter();

  return (
    <View style={{ flex: 1 }}>
      <PersonalitySetup navigation={navigation} route={{ params }} />
    </View>
  );
}
