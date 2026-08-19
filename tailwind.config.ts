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
          700: '#334155',
          500: '#64748B',
          300: '#94A3B8',
          100: '#E2E8F0',
          50: '#F8FAFC',
        },
        surface: '#FFFFFF',
        bg: '#FFFFFF',

        // Cores neutras limpas (sem fundo esverdeado)
        primary: '#00995D',
        primaryDark: '#005C40',
        accent: '#B1D34B',
        accentText: '#0F172A',
        alertBg: '#FEF3C7',
        alertText: '#92400E',
        alertBgDark: '#291804',
        alertTextDark: '#FDE68A',
        background: '#FFFFFF',
        backgroundDark: '#0B0F17', // Dark neutro e elegante (sem tom verde)
        card: '#FFFFFF',
        cardDark: '#151D2A', // Card dark neutro e moderno
        orangeAlert: '#F47920',
        yellowPastel: '#FEF08A',
        pinkPastel: '#FBCFE8',
        bluePastel: '#BAE6FD',
        purplePastel: '#E9D5FF',
      },
      borderRadius: {
        xl2: '28px',
        card: '24px',
        pill: '9999px',
        button: '16px',
        chip: '12px',
      },
      fontFamily: {
        display: ['Sora_700Bold', 'Inter_700Bold', 'sans-serif'],
        heading: ['Sora_600SemiBold', 'Inter_600SemiBold', 'sans-serif'],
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
