import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { Link } from 'expo-router';
import { theme } from '../../src/theme';
import { GlassCard } from '../../components/GlassCard';

type Alert = {
  id: string;
  patientId: string;
  patientName: string;
  type: string;
  severity: 'Low' | 'Medium' | 'High' | 'Critical';
  time: string;
};

const MOCK_ALERTS: Alert[] = [
  {
    id: 'a1',
    patientId: 'ICU-102',
    patientName: 'Jane Smith',
    type: 'Sepsis Risk',
    severity: 'High',
    time: '04:45',
  },
  {
    id: 'a2',
    patientId: 'ICU-103',
    patientName: 'Robert Chang',
    type: 'Respiratory Decline',
    severity: 'Medium',
    time: '05:10',
  },
];

export default function AlertsScreen() {
  const renderItem = ({ item }: { item: Alert }) => {
    const color =
      item.severity === 'Critical'
        ? theme.colors.danger
        : item.severity === 'High'
        ? '#f97316'
        : item.severity === 'Medium'
        ? theme.colors.warning
        : theme.colors.textDim;

    return (
      <Link href={`/patient/${item.patientId}`} asChild>
        <GlassCard style={styles.card}>
          <View style={styles.row}>
            <View>
              <Text style={styles.patientName}>{item.patientName}</Text>
              <Text style={styles.metaText}>
                {item.type} • {item.time}
              </Text>
            </View>
            <View style={[styles.severityPill, { borderColor: color }]}>
              <Text style={[styles.severityText, { color }]}>{item.severity}</Text>
            </View>
          </View>
        </GlassCard>
      </Link>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={MOCK_ALERTS}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContainer}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.title}>Active Alerts</Text>
            <Text style={styles.subtitle}>Tap an alert to open the patient</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  listContainer: {
    padding: theme.spacing.md,
  },
  header: {
    marginBottom: theme.spacing.lg,
  },
  title: {
    ...theme.typography.h2,
  },
  subtitle: {
    ...theme.typography.caption,
    color: theme.colors.textDim,
    marginTop: 4,
  },
  card: {
    marginBottom: theme.spacing.md,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  patientName: {
    ...theme.typography.h3,
  },
  metaText: {
    ...theme.typography.caption,
    marginTop: 4,
  },
  severityPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: theme.borderRadius.round,
    borderWidth: 1,
  },
  severityText: {
    fontSize: 12,
    fontWeight: '700',
  },
});

