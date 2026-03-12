import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { theme } from '../src/theme';
import { useAppStore } from '../src/store/useAppStore';

export default function LoginScreen() {
  const { setUser } = useAppStore();
  const [name, setName] = useState('Demo Nurse');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const fillDemoCredentials = () => {
    setEmail('2004tanvisharma@gmail.com');
    setPassword('Tanvi#31');
  };

  const handleContinue = () => {
    setUser({
      id: 'demo-nurse',
      name: name || 'Demo Nurse',
      role: 'Nurse',
    });
    router.replace('/(tabs)');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Aarogyam</Text>
      <Text style={styles.subtitle}>AI Clinical Intelligence Platform</Text>
      <View style={styles.card}>
        <Text style={styles.label}>Your name</Text>
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={setName}
          placeholder="Enter your name"
          placeholderTextColor={theme.colors.textDim}
        />
        <TouchableOpacity style={styles.button} onPress={handleContinue}>
          <Text style={styles.buttonText}>Continue as Nurse</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.secondaryButton} onPress={fillDemoCredentials}>
          <Text style={styles.secondaryButtonText}>Fill Demo Credentials</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    justifyContent: 'center',
    padding: theme.spacing.lg,
  },
  title: {
    ...theme.typography.h1,
    textAlign: 'center',
  },
  subtitle: {
    ...theme.typography.caption,
    textAlign: 'center',
    marginTop: theme.spacing.sm,
    marginBottom: theme.spacing.xl,
  },
  card: {
    backgroundColor: 'rgba(15,23,42,0.85)',
    borderRadius: theme.borderRadius.lg,
    borderWidth: 1,
    borderColor: 'rgba(148,163,184,0.35)',
    padding: theme.spacing.lg,
  },
  label: {
    ...theme.typography.caption,
    marginBottom: theme.spacing.xs,
  },
  input: {
    borderRadius: theme.borderRadius.md,
    backgroundColor: theme.colors.surfaceLight,
    color: theme.colors.text,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: 10,
    marginBottom: theme.spacing.lg,
  },
  button: {
    backgroundColor: theme.colors.accent,
    borderRadius: theme.borderRadius.lg,
    paddingVertical: 14,
    alignItems: 'center',
  },
  buttonText: {
    ...theme.typography.h3,
  },
  secondaryButton: {
    marginTop: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    paddingVertical: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  secondaryButtonText: {
    ...theme.typography.body,
    color: theme.colors.textDim,
  },
});

