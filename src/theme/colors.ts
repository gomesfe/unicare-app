export const colors = {
  light: {
    primary: '#00995D',
    primaryDark: '#005C40',
    background: '#FFFFFF',
    card: '#FFFFFF',
    cardSecondary: '#F8FAFC',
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
    // OLED-like: preto profundo real, superfícies elevadas seguem a
    // escala de "elevation" do iOS dark mode (nível 1 / nível 2).
    background: '#000000',
    card: '#1C1C1E',
    cardSecondary: '#2C2C2E',
    accent: '#B1D34B',
    accentText: '#FFFFFF',
    alertBg: '#291804',
    alertText: '#FDE68A',
    error: '#EF4444',
    text: '#FFFFFF',
    textSecondary: '#94A3B8',
    border: '#38383A',
  },
  // Acentos de gamificação/dados — sempre usar estes tons, nunca hex soltos.
  accents: {
    orange: '#EA580C',
    yellow: '#F59E0B',
    pink: '#EC4899',
    purple: '#8B5CF6',
    citrus: '#B1D34B',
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
