import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator, Share } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { useAppStore } from '../../src/store/useAppStore';
import { theme } from '../../src/theme';
import { getSupabaseClient } from '../../src/services/supabaseClient';

export default function PatientDetailScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const patients = useAppStore((state) => state.patients);
    const reportLanguage = useAppStore((state) => state.reportLanguage);
    const patient = patients.find((p) => p.id === id);

    const [report, setReport] = useState<any>(null);
    const [isGenerating, setIsGenerating] = useState(false);
    const [timeline, setTimeline] = useState<any[]>([
        { time: '02:00', event: 'Heparin administered by Night Shift' },
        { time: '04:15', event: 'HR spike detected (110 bpm)' },
        { time: '04:40', event: 'O2 saturation drop (91%)' },
    ]);

    const shareHandover = async () => {
        if (!patient || !report) return;
        try {
            await Share.share({
                message: `Shift handover for ${patient.name}\n\n${report}`,
                title: `Handover - ${patient.name}`,
            });
        } catch (error) {
            console.error("Failed to share report:", error);
        }
    };

    const generateHandover = async () => {
        setIsGenerating(true);
        try {
            if (!process.env.EXPO_PUBLIC_SUPABASE_URL) {
                // Mock generation delay
                await new Promise(r => setTimeout(r, 1500));
                setReport(`Vitals Change: BP dropped overnight from 120/80 → 95/60.\n\nMedication Events: Administered Heparin at 02:00 AM.\n\nClinical Risk: MODERATE RISK\n\nRecommended Actions: Monitor BP closely every 15 minutes. Await 6 AM lab results.`);
                return;
            }

            // Real generation calling Edge Function
            const timelineText = timeline.map(t => `${t.time} - ${t.event}`).join('\n');
            const supabase = getSupabaseClient();
            const { data, error } = await supabase.functions.invoke('ai-orchestrator', {
                body: { timelineText, patientId: id, language: reportLanguage }
            });

            if (error) throw error;
            if (data?.handoverReport) {
                setReport(data.handoverReport);
            }
        } catch (error) {
            console.error("Failed to generate report:", error);
            alert("Failed to generate AI report.");
        } finally {
            setIsGenerating(false);
        }
    };

    if (!patient) {
        return (
            <View style={styles.container}>
                <Text style={styles.header}>Patient not found.</Text>
                <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
                    <Text style={styles.backButtonText}>Go Back</Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <View style={styles.navBar}>
                <TouchableOpacity onPress={() => router.back()}>
                    <Text style={styles.backArrow}>←</Text>
                </TouchableOpacity>
                <Text style={styles.navTitle}>Patient Overview</Text>
                <View style={{ width: 24 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.header}>
                    <Text style={styles.patientName}>{patient.name}</Text>
                    <Text style={styles.patientInfo}>{patient.room} | Age {patient.age} | {patient.id}</Text>
                </View>

                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>✨ AI Shift Handover Report</Text>
                        <View style={styles.actionsRow}>
                            <TouchableOpacity style={styles.generateBtn} onPress={generateHandover} disabled={isGenerating}>
                                <Text style={styles.generateBtnText}>{isGenerating ? 'Analyzing...' : 'Generate New'}</Text>
                            </TouchableOpacity>
                            {!!report && !isGenerating && (
                                <TouchableOpacity style={styles.shareBtn} onPress={shareHandover}>
                                    <Text style={styles.shareBtnText}>Share</Text>
                                </TouchableOpacity>
                            )}
                        </View>
                    </View>
                    
                    <View style={styles.aiCard}>
                        {isGenerating ? (
                            <ActivityIndicator color={theme.colors.accent} style={{ padding: 20 }}/>
                        ) : report ? (
                            <Text style={styles.aiReportText}>{report}</Text>
                        ) : (
                            <Text style={styles.aiReportText}>No recent report. Tap Generate New to create one.</Text>
                        )}
                    </View>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>🕒 Event Timeline</Text>
                    {timeline.map((item, idx) => (
                        <View key={idx} style={styles.timelineItem}>
                            <View style={styles.timelineDot} />
                            <View style={styles.timelineContent}>
                                <Text style={styles.timelineTime}>{item.time}</Text>
                                <Text style={styles.timelineEvent}>{item.event}</Text>
                            </View>
                        </View>
                    ))}
                </View>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    navBar: {
        padding: theme.spacing.lg,
        paddingTop: theme.spacing.xxl,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: theme.colors.surface,
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.border,
    },
    backArrow: {
        ...theme.typography.h2,
        color: theme.colors.primaryLight,
    },
    navTitle: {
        ...theme.typography.h3,
        color: theme.colors.text,
    },
    scrollContent: {
        padding: theme.spacing.md,
        paddingBottom: 40,
    },
    header: {
        marginBottom: theme.spacing.lg,
    },
    patientName: {
        ...theme.typography.h1,
        color: theme.colors.text,
    },
    patientInfo: {
        ...theme.typography.body,
        color: theme.colors.textDim,
    },
    section: {
        marginBottom: theme.spacing.xl,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: theme.spacing.sm,
    },
    actionsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: theme.spacing.sm,
    },
    sectionTitle: {
        ...theme.typography.h3,
        color: theme.colors.primaryLight,
    },
    generateBtn: {
        backgroundColor: theme.colors.accent,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: theme.borderRadius.md,
    },
    generateBtnText: {
        color: '#FFF',
        fontSize: 12,
        fontWeight: '700',
    },
    shareBtn: {
        backgroundColor: theme.colors.surface,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: theme.borderRadius.md,
        borderWidth: 1,
        borderColor: theme.colors.border,
        marginLeft: theme.spacing.sm,
    },
    shareBtnText: {
        color: theme.colors.text,
        fontSize: 12,
        fontWeight: '600',
    },
    aiCard: {
        backgroundColor: theme.colors.surfaceLight,
        padding: theme.spacing.lg,
        borderRadius: theme.borderRadius.lg,
        borderLeftWidth: 4,
        borderLeftColor: theme.colors.accent,
        minHeight: 100,
        justifyContent: 'center',
    },
    aiReportText: {
        ...theme.typography.body,
        color: theme.colors.text,
        lineHeight: 24,
    },
    timelineItem: {
        flexDirection: 'row',
        marginBottom: theme.spacing.md,
        alignItems: 'flex-start',
    },
    timelineDot: {
        width: 12,
        height: 12,
        borderRadius: 6,
        backgroundColor: theme.colors.primaryLight,
        marginTop: 6,
        marginRight: theme.spacing.md,
    },
    timelineContent: {
        flex: 1,
        backgroundColor: theme.colors.surface,
        padding: theme.spacing.md,
        borderRadius: theme.borderRadius.md,
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    timelineTime: {
        ...theme.typography.caption,
        color: theme.colors.accent,
        fontWeight: '700',
        marginBottom: 4,
    },
    timelineEvent: {
        ...theme.typography.body,
        color: theme.colors.text,
    },
    backButton: {
        padding: theme.spacing.md,
        backgroundColor: theme.colors.primary,
        borderRadius: theme.borderRadius.md,
        alignSelf: 'flex-start',
        marginTop: theme.spacing.md,
    },
    backButtonText: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: '600',
    },
});
