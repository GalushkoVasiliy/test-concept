export const themeColors = {
  dark: {
    background: '#0B0D10',
    surface: '#111827',
    surfaceElevated: '#1F2933',
    textPrimary: '#E5E7EB',
    textSecondary: '#9CA3AF',
    border: '#1F2937',
    accent: '#0F766E',
    icon: '#E5E7EB',
    handle: '#334155',
  },
  light: {
    background: '#F8FAFC',
    surface: '#FFFFFF',
    surfaceElevated: '#F1F5F9',
    textPrimary: '#0F172A',
    textSecondary: '#475569',
    border: '#E2E8F0',
    accent: '#0F766E',
    icon: '#0F172A',
    handle: '#CBD5F5',
  },
} as const;

export type ThemeMode = keyof typeof themeColors;
export type ThemeColors = (typeof themeColors)[ThemeMode];
