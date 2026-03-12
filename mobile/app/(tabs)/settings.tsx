import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { theme } from '../../src/theme';
import { useAppStore } from '../../src/store/useAppStore';

const languages = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'Hindi' },
  { code: 'es', label: 'Spanish' },
] as const;

export default function SettingsScreen() {
  const { uiLanguage, reportLanguage, setUiLanguage, setReportLanguage } = useAppStore();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Settings</Text>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Interface Language</Text>
        <View style={styles.chipRow}>
          {languages.map((lang) => (
            <TouchableOpacity
              key={lang.code}
              style={[
                styles.chip,
                uiLanguage === lang.code && styles.chipActive,
              ]}
              onPress={() => setUiLanguage(lang.code)}
            >
              <Text
                style={[
                  styles.chipText,
                  uiLanguage === lang.code && styles.chipTextActive,
                ]}
              >
                {lang.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Report Language</Text>
        <View style={styles.chipRow}>
          {languages.map((lang) => (
            <TouchableOpacity
              key={lang.code}
              style={[
                styles.chip,
                reportLanguage === lang.code && styles.chipActive,
              ]}
              onPress={() => setReportLanguage(lang.code)}
            >
              <Text
                style={[
                  styles.chipText,
                  reportLanguage === lang.code && styles.chipTextActive,
                ]}
              >
                {lang.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    padding: theme.spacing.md,
  },
  title: {
    ...theme.typography.h2,
    marginBottom: theme.spacing.lg,
  },
  section: {
    marginBottom: theme.spacing.xl,
  },
  sectionTitle: {
    ...theme.typography.h3,
    marginBottom: theme.spacing.sm,
  },
  chipRow: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
  },
  chip: {
    borderRadius: theme.borderRadius.round,
    borderWidth: 1,
    borderColor: theme.colors.border,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  chipActive: {
    backgroundColor: theme.colors.accent,
    borderColor: theme.colors.accent,
  },
  chipText: {
    ...theme.typography.caption,
  },
  chipTextActive: {
    color: '#000',
    fontWeight: '600',
  },
});

