export const theme = {
  colors: {
    primary: '#F9FAFB',
    primaryLight: '#E5E7EB',
    secondary: '#111827',
    accent: '#A855F7',
    background: '#020617',
    surface: '#020617',
    surfaceLight: '#020617',
    text: '#F8FAFC',
    textDim: '#94A3B8',
    success: '#10B981', // Emerald
    warning: '#F59E0B', // Amber
    danger: '#EF4444', // Red 500
    border: '#334155',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },
  borderRadius: {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    round: 9999,
  },
  typography: {
    h1: { fontSize: 32, fontWeight: '800' as const, color: '#F9FAFB' },
    h2: { fontSize: 24, fontWeight: '700' as const, color: '#F9FAFB' },
    h3: { fontSize: 20, fontWeight: '600' as const, color: '#F9FAFB' },
    body: { fontSize: 16, fontWeight: '400' as const, color: '#F9FAFB' },
    caption: { fontSize: 14, fontWeight: '400' as const, color: '#94A3B8' },
  },
};
