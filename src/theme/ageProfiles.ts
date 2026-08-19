/**
 * UniCare — Preferências de Visualização e Acessibilidade
 * Configura tamanho de fonte, densidade de espaçamento, áreas de toque e contraste
 * com base na preferência visual do usuário (sem categorização por idade).
 */

export type DisplayMode = 'compact' | 'balanced' | 'expanded';
export type AgeGroup = DisplayMode; // Retrocompatibilidade

export interface DisplayProfile {
  id: DisplayMode;
  label: string;
  subtitle: string;
  fontScale: number;
  contrast: 'AA' | 'AAA';
  spacingScale: number;
  touchTarget: number;
  motion: 'full' | 'reduced' | 'minimal';
  cornerRadius: number;
  iconStroke: number;
}

export type AgeProfile = DisplayProfile;

export const DISPLAY_PROFILES: Record<DisplayMode, DisplayProfile> = {
  compact: {
    id: 'compact',
    label: 'Modo Compacto',
    subtitle: 'Mais conteúdo visível, fontes normais e navegação ágil',
    fontScale: 1.0,
    contrast: 'AA',
    spacingScale: 1.0,
    touchTarget: 44,
    motion: 'full',
    cornerRadius: 20,
    iconStroke: 1.5,
  },
  balanced: {
    id: 'balanced',
    label: 'Modo Equilibrado',
    subtitle: 'Equilíbrio confortável entre tamanho de texto e espaçamento',
    fontScale: 1.12,
    contrast: 'AA',
    spacingScale: 1.12,
    touchTarget: 50,
    motion: 'reduced',
    cornerRadius: 18,
    iconStroke: 1.75,
  },
  expanded: {
    id: 'expanded',
    label: 'Modo Ampliado',
    subtitle: 'Fontes grandes, botões destacados e máxima legibilidade',
    fontScale: 1.32,
    contrast: 'AAA',
    spacingScale: 1.28,
    touchTarget: 56,
    motion: 'minimal',
    cornerRadius: 16,
    iconStroke: 2,
  },
};

export const AGE_PROFILES = DISPLAY_PROFILES;

// Escala tipográfica base (pt)
export const TYPE_SCALE_BASE = {
  display: 32,
  h1: 26,
  h2: 21,
  h3: 18,
  body: 15,
  bodySmall: 13,
  caption: 11,
};

// Duração/curva de animação
export const MOTION_TOKENS = {
  full: { damping: 14, stiffness: 140 },
  reduced: { damping: 20, stiffness: 160 },
  minimal: { damping: 26, stiffness: 200 },
};
