import React, { useState } from 'react';
import { View, TextInput, StyleSheet, Alert } from 'react-native';
import AppText from '../components/AppText';
import { signInGuest, signInEmail, registerEmail, signOut } from '../firebase/initFirebase';
import { useAuthStore } from '../store/authStore';
import GradientBackground from '../components/GradientBackground';
import GlassCard from '../components/GlassCard';
import PrimaryButton from '../components/PrimaryButton';

export default function AuthScreen({ navigation }: any) {
  const auth = useAuthStore((s) => s.user);
  const setUser = useAuthStore((s) => s.setUser);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  async function handleGuest() {
    try {
      await signInGuest();
      navigation.replace('AvatarSelection');
    } catch (e) {
      Alert.alert('Error', 'Guest sign-in failed');
    }
  }

  async function handleEmailSignIn() {
    try {
      await signInEmail(email, password);
      navigation.replace('AvatarSelection');
    } catch (e) {
      Alert.alert('Error', 'Email sign-in failed');
    }
  }

  async function handleRegister() {
    try {
      await registerEmail(email, password);
      navigation.replace('AvatarSelection');
    } catch (e) {
      Alert.alert('Error', 'Registration failed');
    }
  }

  async function handleSignOut() {
    await signOut();
    setUser(null);
  }

  return (
    <GradientBackground>
      <View style={styles.outer}>
        <GlassCard style={styles.card}>
          <AppText variant="h2" weight="bold" style={{ color: '#fff', fontSize: 20, marginBottom: 12 }}>Sign In</AppText>
          {auth ? (
            <>
              <AppText variant="body" style={{ color: '#A0A0B0', marginBottom: 8 }}>Signed in as {auth.email || auth.uid}</AppText>
              <PrimaryButton title="Continue" onPress={() => navigation.replace('AvatarSelection')} />
              <View style={{ height: 12 }} />
              <PrimaryButton title="Sign Out" onPress={handleSignOut} />
            </>
          ) : (
            <>
              <TextInput placeholder="Email" value={email} onChangeText={setEmail} style={styles.input} placeholderTextColor="#A0A0B0" />
              <TextInput placeholder="Password" value={password} onChangeText={setPassword} style={styles.input} placeholderTextColor="#A0A0B0" secureTextEntry />
              <PrimaryButton title="Sign In with Email" onPress={handleEmailSignIn} />
              <View style={{ height: 8 }} />
              <PrimaryButton title="Register" onPress={handleRegister} />
              <View style={{ height: 8 }} />
              <PrimaryButton title="Continue as Guest" onPress={handleGuest} />
            </>
          )}
        </GlassCard>
      </View>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  outer: { flex: 1, backgroundColor: '#0F0F1F', alignItems: 'center', justifyContent: 'center', padding: 16 },
  card: { width: '100%', padding: 12 },
  input: { width: '100%', padding: 12, marginBottom: 8, backgroundColor: 'rgba(255,255,255,0.03)', color: '#fff', borderRadius: 8 }
});
