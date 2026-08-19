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

export interface AppState {
  ageGroup: DisplayMode; // Modo de visualização selecionado
  setAgeGroup: (g: DisplayMode) => void;
  profile: DisplayProfile;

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
  ageGroup: "balanced",
  profile: DISPLAY_PROFILES["balanced"],
  setAgeGroup: (g) => set({ ageGroup: g, profile: DISPLAY_PROFILES[g] || DISPLAY_PROFILES["balanced"] }),

  darkMode: false,
  toggleDarkMode: () => set((s) => ({ darkMode: !s.darkMode })),
  setDarkMode: (v) => set({ darkMode: v }),

  fontOverride: null,
  setFontOverride: (v) => set({ fontOverride: v }),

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
  const profile = useAppStore((s) => s.profile);
  return fontOverride ?? (profile?.fontScale ?? 1);
};
