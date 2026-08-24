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
  setAgeGroup: (g) => {
    const validMode: DisplayMode = (g && g in DISPLAY_PROFILES) ? g : "balanced";
    const newProfile = DISPLAY_PROFILES[validMode];
    if (!newProfile || typeof newProfile.fontScale !== 'number' || isNaN(newProfile.fontScale)) {
      // Defensive fallback — never allow undefined/NaN profile
      set({
        ageGroup: 'balanced',
        profile: DISPLAY_PROFILES['balanced'],
        fontOverride: null,
      });
      return;
    }
    set({
      ageGroup: validMode,
      profile: newProfile,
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
  const fontScale = useAppStore((s) => s.profile?.fontScale);
  const effective = fontOverride ?? fontScale ?? 1.0;
  return typeof effective === 'number' && !isNaN(effective) && effective > 0 ? effective : 1.0;
};
