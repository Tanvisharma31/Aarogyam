import { create } from 'zustand';
import { supabase } from '../services/supabaseClient';

interface User {
    id: string;
    name: string;
    role: 'Nurse' | 'Doctor' | 'Admin';
}

interface Patient {
    id: string;
    name: string;
    room: string;
    age: number;
    condition: string;
    riskScore: number;
}

interface AppState {
    user: User | null;
    patients: Patient[];
    isLoading: boolean;
    uiLanguage: 'en' | 'hi' | 'es';
    reportLanguage: 'en' | 'hi' | 'es';
    setUser: (user: User | null) => void;
    setPatients: (patients: Patient[]) => void;
    setUiLanguage: (lang: 'en' | 'hi' | 'es') => void;
    setReportLanguage: (lang: 'en' | 'hi' | 'es') => void;
    fetchPatients: () => Promise<void>;
}

export const useAppStore = create<AppState>((set) => ({
    user: null, // start as unauthenticated
    patients: [
        {
            id: 'ICU-101',
            name: 'John Doe',
            room: 'ICU Bed 1',
            age: 65,
            condition: 'Post CABG',
            riskScore: 25, // relatively low
        },
        {
            id: 'ICU-102',
            name: 'Jane Smith',
            room: 'ICU Bed 2',
            age: 48,
            condition: 'Sepsis Protocol',
            riskScore: 85, // high risk
        },
        {
            id: 'ICU-103',
            name: 'Robert Chang',
            room: 'ICU Bed 3',
            age: 72,
            condition: 'Acute ARDS',
            riskScore: 60, // moderate
        },
    ],
    isLoading: false,
    uiLanguage: 'en',
    reportLanguage: 'en',
    setUser: (user) => set({ user }),
    setPatients: (patients) => set({ patients }),
    setUiLanguage: (lang) => set({ uiLanguage: lang }),
    setReportLanguage: (lang) => set({ reportLanguage: lang }),
    fetchPatients: async () => {
        set({ isLoading: true });
        try {
            if (!process.env.EXPO_PUBLIC_SUPABASE_URL) {
                // Return mock data if no Supabase configured
                set({ isLoading: false });
                return;
            }

            const { data, error } = await supabase
                .from('patients')
                .select('*')
                .order('admission_date', { ascending: false });
                
            if (error) throw error;
            
            if (data && data.length > 0) {
                const formattedPatients: Patient[] = data.map(p => ({
                    id: p.id,
                    name: `${p.first_name} ${p.last_name}`,
                    room: p.room_number || 'TBD',
                    age: new Date().getFullYear() - new Date(p.dob).getFullYear(),
                    condition: p.status,
                    riskScore: 0, // In reality, fetch from shift_reports or calculate
                }));
                set({ patients: formattedPatients });
            }
        } catch (error) {
            console.error('Error fetching patients:', error);
        } finally {
            set({ isLoading: false });
        }
    }
}));
