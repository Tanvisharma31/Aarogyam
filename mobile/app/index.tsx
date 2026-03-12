import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { router } from 'expo-router';
import { useAppStore } from '../src/store/useAppStore';
import { theme } from '../src/theme';
import { getSupabaseClient } from '../src/services/supabaseClient';

export default function LoginScreen() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const setUser = useAppStore((state) => state.setUser);

    const handleLogin = async () => {
        try {
            // Check if backend configured
            if (!process.env.EXPO_PUBLIC_SUPABASE_URL) {
                // Mock login for demo if no Supabase configured
                console.warn('No Supabase URL configured. Using mock login.');
                setUser({ id: '1', name: 'Tanvi', role: 'Nurse' });
                router.replace('/(tabs)');
                return;
            }

            const supabase = getSupabaseClient();
            const { data, error } = await supabase.auth.signInWithPassword({
                email,
                password,
            });

            if (error) throw error;
            
            // Fetch profile data (typed)
            const { data: profile } = await supabase
                .from('users')
                .select('full_name, role')
                .eq('id', data.user.id)
                .single<{ full_name: string | null; role: 'Nurse' | 'Doctor' | 'Admin' | null }>();

            setUser({ 
                id: data.user.id, 
                name: profile?.full_name || 'Nurse', 
                role: profile?.role || 'Nurse' 
            });
            
            router.replace('/(tabs)');
        } catch (error: any) {
            console.error('Login Error:', error.message);
            alert(error.message);
        }
    };

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
            <View style={styles.content}>
                <View style={styles.logoContainer}>
                    <Text style={styles.brand}>AAROGYAM</Text>
                    <Text style={styles.tagline}>Clinical Intelligence Platform</Text>
                </View>

                <View style={styles.form}>
                    <Text style={styles.label}>Email Address</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="nurse@hospital.com"
                        placeholderTextColor="#475569"
                        value={email}
                        onChangeText={setEmail}
                        keyboardType="email-address"
                        autoCapitalize="none"
                    />

                    <Text style={styles.label}>Password</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="••••••••"
                        placeholderTextColor="#475569"
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry
                    />

                    <TouchableOpacity style={styles.button} onPress={handleLogin}>
                        <Text style={styles.buttonText}>Sign In</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        padding: theme.spacing.xl,
    },
    logoContainer: {
        alignItems: 'center',
        marginBottom: 60,
    },
    brand: {
        ...theme.typography.h1,
        color: theme.colors.primaryLight,
        letterSpacing: 2,
        marginBottom: theme.spacing.sm,
    },
    tagline: {
        ...theme.typography.body,
        color: theme.colors.textDim,
    },
    form: {
        gap: theme.spacing.md,
    },
    label: {
        ...theme.typography.caption,
        color: theme.colors.textDim,
        marginBottom: 4,
    },
    input: {
        backgroundColor: theme.colors.surface,
        color: theme.colors.text,
        height: 54,
        borderRadius: theme.borderRadius.md,
        paddingHorizontal: theme.spacing.md,
        borderWidth: 1,
        borderColor: theme.colors.border,
        fontSize: 16,
    },
    button: {
        backgroundColor: theme.colors.primary,
        height: 54,
        borderRadius: theme.borderRadius.md,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: theme.spacing.md,
        shadowColor: theme.colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
    },
    buttonText: {
        ...theme.typography.h3,
        color: '#FFF',
    },
});
