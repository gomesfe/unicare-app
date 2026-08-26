/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx,ts,tsx}', './src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Marca UniCare — verde-saúde Unimed + azul-confiança
        brand: {
          50: '#EAF7F0',
          100: '#CDEEDD',
          300: '#7FD3AC',
          500: '#00995D', // Unimed Verde Oficial
          600: '#007A4B',
          700: '#005C40',
          900: '#003827',
        },
        trust: {
          500: '#1E5AA8', // Azul Unimed
          700: '#123E77',
        },
        amber: {
          100: '#FEF3C7',
          500: '#F59E0B',
          700: '#B45309',
        },
        danger: {
          100: '#FEE2E2',
          500: '#EF4444',
          700: '#B91C1C',
        },
        ink: {
          900: '#0F172A',
          800: '#1E293B',
          700: '#334155',
          600: '#475569',
          500: '#64748B',
          300: '#94A3B8',
          100: '#E2E8F0',
          50: '#F8FAFC',
        },
        surface: '#FFFFFF',
        bg: '#FFFFFF',

        // Cores neutras limpas (sem fundo esverdeado)
        primary: { DEFAULT: '#00995D', dark: '#005C40' },
        primaryDark: '#005C40',
        accent: '#B1D34B',
        accentText: '#0F172A',
        alertBg: '#FEF3C7',
        alertText: '#92400E',
        alertBgDark: '#291804',
        alertTextDark: '#FDE68A',
        background: '#FFFFFF',
        // Dark mode "OLED-like": preto profundo real, não cinza-azulado
        backgroundDark: '#000000',
        card: '#FFFFFF',
        cardDark: '#1C1C1E', // Superfície elevada nível 1 (padrão iOS dark)
        cardDark2: '#2C2C2E', // Superfície elevada nível 2 (cards aninhados, inputs)
        borderDark: '#38383A',
        orangeAlert: '#F47920',
        yellow: { pastel: '#FEF08A' },
        pink: { pastel: '#FBCFE8' },
        blue: { pastel: '#BAE6FD' },
        purple: { pastel: '#E9D5FF' },
        yellowPastel: '#FEF08A',
        pinkPastel: '#FBCFE8',
        bluePastel: '#BAE6FD',
        purplePastel: '#E9D5FF',
        // Acentos de gamificação/dados — usar sempre estes tons (nunca hex soltos)
        accents: {
          orange: '#EA580C',
          yellow: '#F59E0B',
          pink: '#EC4899',
          purple: '#8B5CF6',
          citrus: '#B1D34B',
        },
      },
      borderRadius: {
        // Design system: 2 raios padrão para todo o app (casa com
        // DISPLAY_PROFILES.balanced.cornerRadius em src/theme/ageProfiles.ts)
        DEFAULT: '18px',
        card: '18px',
        xl2: '28px',
        'card-lg': '28px',
        pill: '9999px',
        button: '16px',
        chip: '12px',
      },
      fontFamily: {
        // Identidade obrigatória: Inter em todo o app (Bold/SemiBold/Regular/Medium)
        display: ['Inter_700Bold', 'sans-serif'],
        heading: ['Inter_600SemiBold', 'sans-serif'],
        body: ['Inter_400Regular', 'sans-serif'],
        'body-medium': ['Inter_500Medium', 'sans-serif'],
        'body-semibold': ['Inter_600SemiBold', 'sans-serif'],
        inter: ['Inter', 'Inter_400Regular', 'Inter_500Medium', 'Inter_600SemiBold', 'Inter_700Bold', 'sans-serif'],
        sans: ['Inter', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
