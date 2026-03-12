import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { Link } from 'expo-router';
import { useFocusEffect } from 'expo-router';
import { useAppStore } from '../../src/store/useAppStore';
import { theme } from '../../src/theme';
import { GlassCard } from '../../components/GlassCard';

export default function PatientsScreen() {
  const { patients, fetchPatients, isLoading } = useAppStore();

  useFocusEffect(
    React.useCallback(() => {
      fetchPatients();
    }, [])
  );

  const renderItem = ({ item }: { item: any }) => {
    const isHighRisk = item.riskScore > 75;
    return (
      <Link href={`/patient/${item.id}`} asChild>
        <TouchableOpacity activeOpacity={0.85}>
          <GlassCard style={styles.card}>
          <View style={styles.cardHeader}>
            <View>
              <Text style={styles.patientName}>{item.name}</Text>
              <Text style={styles.patientInfo}>{item.room} | Age: {item.age}</Text>
            </View>
            <View style={[styles.riskBadge, { backgroundColor: isHighRisk ? theme.colors.danger : theme.colors.warning }]}>
              <Text style={styles.riskText}>Risk: {item.riskScore}</Text>
            </View>
          </View>
          <View style={styles.cardBody}>
            <Text style={styles.conditionText} numberOfLines={1}>
              Condition: {item.condition}
            </Text>
          </View>
          </GlassCard>
        </TouchableOpacity>
      </Link>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={patients}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContainer}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.title}>My Shift Patients</Text>
            <Text style={styles.subtitle}>Current Shift: 08:00 - 20:00</Text>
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
    color: theme.colors.text,
  },
  subtitle: {
    ...theme.typography.caption,
    color: theme.colors.textDim,
    marginTop: 4,
  },
  card: {
    marginBottom: theme.spacing.md,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: theme.spacing.sm,
  },
  patientName: {
    ...theme.typography.h3,
    color: theme.colors.primaryLight,
  },
  patientInfo: {
    ...theme.typography.caption,
    color: theme.colors.textDim,
    marginTop: 4,
  },
  riskBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: theme.borderRadius.round,
  },
  riskText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '700',
  },
  cardBody: {
    marginTop: theme.spacing.xs,
  },
  conditionText: {
    ...theme.typography.body,
    color: theme.colors.text,
  },
});
