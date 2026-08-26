/**
 * UniCare — Design Tokens
 *
 * Fonte única de verdade do design system. Todo componente novo (e toda tela
 * refatorada) deve consumir estes valores em vez de cores/espaçamentos/raios
 * soltos ("hardcoded") no meio do JSX.
 *
 * Uso:
 *  - Classes Tailwind/NativeWind (`bg-primary`, `rounded-card`, etc.) cobrem a
 *    maior parte dos casos — ver tailwind.config.ts para os mesmos valores.
 *  - Este arquivo cobre o que precisa de um valor em JS/`style`: sombras
 *    (RN não expressa blur difuso só com utilitário), durações de animação e
 *    o raio/toque dinâmicos por perfil de acessibilidade.
 */
import { getColors, colors as PALETTE } from './colors';
import { DISPLAY_PROFILES, MOTION_TOKENS, TYPE_SCALE_BASE, DisplayMode } from './ageProfiles';

export { getColors, PALETTE, DISPLAY_PROFILES, MOTION_TOKENS, TYPE_SCALE_BASE };
export type { DisplayMode };

/**
 * Raio de borda — apenas 2 valores padrão em todo o app (mais "pill" para
 * elementos circulares/cápsula). `md` casa com o padrão do perfil de
 * acessibilidade "Equilibrado" (ver DISPLAY_PROFILES.balanced.cornerRadius) —
 * componentes interativos (Card, Button) continuam lendo o valor dinâmico
 * de `useAppStore` para escalar com o perfil selecionado; `lg` é fixo e usado
 * em superfícies grandes/estáticas (bottom sheets, heroes) que não precisam
 * escalar com a área de toque.
 */
export const radius = {
  sm: 12, // chips, badges, inputs pequenos
  md: 18, // padrão: cards, botões, widgets (perfil "Equilibrado")
  lg: 28, // cards grandes / hero / bottom sheets
  pill: 9999,
} as const;

/** Escala de espaçamento (múltiplos de 4, convenção iOS/Material). */
export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
} as const;

/**
 * Sombras suaves e difusas — nunca duras. `elevation` cobre Android,
 * `shadow*` cobre iOS/Web. Usar sempre um destes presets em vez de valores
 * de sombra inventados por tela.
 */
export const shadow = {
  none: {},
  card: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 2,
  },
  soft: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.07,
    shadowRadius: 24,
    elevation: 5,
  },
  floating: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 14 },
    shadowOpacity: 0.14,
    shadowRadius: 32,
    elevation: 12,
  },
} as const;

/** Durações de transição/animação em ms — a velocidade real também respeita o perfil de acessibilidade (motion). */
export const duration = {
  fast: 150,
  base: 250,
  slow: 400,
} as const;

/** Acentos de gamificação/dados — usar sempre estes tons semânticos. */
export const accents = PALETTE.accents;
