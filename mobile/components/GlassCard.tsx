import React from 'react';
import { View, StyleSheet, ViewProps } from 'react-native';
import { theme } from '../src/theme';

type Props = ViewProps & {
  children: React.ReactNode;
};

export function GlassCard({ children, style, ...rest }: Props) {
  return (
    <View style={[styles.card, style]} {...rest}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'rgba(15,23,42,0.85)',
    borderRadius: theme.borderRadius.lg,
    borderWidth: 1,
    borderColor: 'rgba(148,163,184,0.35)',
    padding: theme.spacing.md,
  },
});

