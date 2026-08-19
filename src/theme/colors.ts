export const colors = {
  light: {
    primary: '#00995D',
    primaryDark: '#005C40',
    background: '#FFFFFF',
    card: '#FFFFFF',
    accent: '#B1D34B',
    accentText: '#0F172A',
    alertBg: '#FEF3C7',
    alertText: '#92400E',
    error: '#EF4444',
    text: '#0F172A',
    textSecondary: '#64748B',
    border: '#E2E8F0',
  },
  dark: {
    primary: '#00995D',
    primaryDark: '#007A4B',
    background: '#0B0F17',
    card: '#151D2A',
    accent: '#B1D34B',
    accentText: '#FFFFFF',
    alertBg: '#291804',
    alertText: '#FDE68A',
    error: '#EF4444',
    text: '#FFFFFF',
    textSecondary: '#94A3B8',
    border: '#263345',
  },
  pastel: {
    yellow: '#FEF08A',
    pink: '#FBCFE8',
    blue: '#BAE6FD',
    purple: '#E9D5FF',
  },
};

export function getColors(isDark: boolean) {
  return isDark ? colors.dark : colors.light;
}
