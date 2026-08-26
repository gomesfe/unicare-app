import { create } from "zustand";
import { DisplayMode, DISPLAY_PROFILES, DisplayProfile } from "./ageProfiles";

export interface ConsentState {
  // 3 Consentimentos Granulares LGPD (Art. 11 & Art. 5º, II)
  termsAndPrivacy: boolean; // Obrigatório para uso do app
  aiProcessing: boolean;    // Obrigatório para análise de exames por IA
  communications: boolean;  // Opcional (notificações e novidades)

  // Metadados legais e retrocompatibilidade
  aiAnalysis?: boolean;
  healthScore?: boolean;
  telemedicineSharing?: boolean;
  anonymizedData?: boolean;
  acceptedAt: string | null;
  termsVersion: string;
}

export interface UserData {
  name?: string;
  firstName?: string;
  email?: string;
  cpf?: string;
  unimedCardNumber?: string;
  planName?: string;
}

export interface AppState {
  user: UserData | null;
  setUser: (u: Partial<UserData> | null) => void;

  ageGroup: DisplayMode; // Modo de visualização selecionado
  setAgeGroup: (g: DisplayMode) => void;
  profile: DisplayProfile;

  // Primitivos escalares para renderização rápida e isolada
  fontScale: number;
  cornerRadius: number;
  touchTarget: number;
  isHighContrast: boolean;

  darkMode: boolean;
  toggleDarkMode: () => void;
  setDarkMode: (v: boolean) => void;

  fontOverride: number | null; // ajuste fino manual
  setFontOverride: (v: number | null) => void;

  consent: ConsentState;
  setConsent: (c: Partial<ConsentState>) => void;

  onboardingDone: boolean;
  completeOnboarding: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  user: null,
  setUser: (u) => set((s) => ({ user: u === null ? null : { ...s.user, ...u } })),

  ageGroup: "balanced",
  profile: DISPLAY_PROFILES["balanced"],
  fontScale: 1.0,
  cornerRadius: 18,
  touchTarget: 48,
  isHighContrast: false,

  setAgeGroup: (g) => {
    const validMode: DisplayMode = (g && g in DISPLAY_PROFILES) ? g : "balanced";
    const currentGroup = useAppStore.getState().ageGroup;
    if (currentGroup === validMode) return;

    const newProfile = DISPLAY_PROFILES[validMode] || DISPLAY_PROFILES["balanced"];
    const safeFontScale = typeof newProfile.fontScale === 'number' && !isNaN(newProfile.fontScale) ? newProfile.fontScale : 1.0;
    const safeRadius = typeof newProfile.cornerRadius === 'number' && !isNaN(newProfile.cornerRadius) ? newProfile.cornerRadius : 18;
    const safeTarget = typeof newProfile.touchTarget === 'number' && !isNaN(newProfile.touchTarget) ? newProfile.touchTarget : 48;
    const safeContrast = newProfile.contrast === 'AAA';

    set({
      ageGroup: validMode,
      profile: newProfile,
      fontScale: safeFontScale,
      cornerRadius: safeRadius,
      touchTarget: safeTarget,
      isHighContrast: safeContrast,
      fontOverride: null,
    });
  },

  darkMode: false,
  toggleDarkMode: () => set((s) => ({ darkMode: !s.darkMode })),
  setDarkMode: (v) => set({ darkMode: v }),

  fontOverride: null,
  setFontOverride: (v) => set({ fontOverride: typeof v === 'number' && !isNaN(v) ? v : null }),

  consent: {
    termsAndPrivacy: false,
    aiProcessing: false,
    communications: true,
    aiAnalysis: false,
    healthScore: false,
    telemedicineSharing: false,
    anonymizedData: false,
    acceptedAt: null,
    termsVersion: "2.0.0",
  },
  setConsent: (c) => set((s) => ({ consent: { ...s.consent, ...c } })),

  onboardingDone: false,
  completeOnboarding: () => set({ onboardingDone: true }),
}));

export const useEffectiveFontScale = () => {
  const fontOverride = useAppStore((s) => s.fontOverride);
  const fontScale = useAppStore((s) => s.fontScale);
  const effective = fontOverride ?? fontScale ?? 1.0;
  return typeof effective === 'number' && !isNaN(effective) && effective > 0 ? effective : 1.0;
};
