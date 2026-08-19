import React, { createContext, useContext, useState, ReactNode } from 'react';
import { AgeProfile } from '../theme/typography';

interface Consents {
  terms: boolean;
  ai: boolean;
  marketing: boolean;
}

interface AnamnesisData {
  [key: string]: any; // Allow dynamic form fields for the scope of this setup
}

interface OnboardingContextProps {
  ageProfile: AgeProfile | null;
  setAgeProfile: (profile: AgeProfile) => void;
  anamnesisStep: number;
  setAnamnesisStep: (step: number) => void;
  anamnesisData: AnamnesisData;
  updateAnamnesisData: (data: Partial<AnamnesisData>) => void;
  consentsAccepted: Consents;
  setConsents: (consents: Consents) => void;
  isOnboardingComplete: boolean;
  completeOnboarding: () => void;
}

export const OnboardingContext = createContext<OnboardingContextProps | undefined>(undefined);

export const OnboardingProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [ageProfile, setAgeProfile] = useState<AgeProfile | null>(null);
  const [anamnesisStep, setAnamnesisStep] = useState<number>(1);
  const [anamnesisData, setAnamnesisData] = useState<AnamnesisData>({});
  const [consentsAccepted, setConsentsState] = useState<Consents>({
    terms: false,
    ai: false,
    marketing: false,
  });
  const [isOnboardingComplete, setIsOnboardingComplete] = useState<boolean>(false);

  const updateAnamnesisData = (data: Partial<AnamnesisData>) => {
    setAnamnesisData((prev) => ({ ...prev, ...data }));
  };

  const setConsents = (consents: Consents) => {
    setConsentsState(consents);
  };

  const completeOnboarding = () => {
    setIsOnboardingComplete(true);
  };

  return (
    <OnboardingContext.Provider
      value={{
        ageProfile,
        setAgeProfile,
        anamnesisStep,
        setAnamnesisStep,
        anamnesisData,
        updateAnamnesisData,
        consentsAccepted,
        setConsents,
        isOnboardingComplete,
        completeOnboarding,
      }}
    >
      {children}
    </OnboardingContext.Provider>
  );
};

export const useOnboarding = () => {
  const context = useContext(OnboardingContext);
  if (!context) {
    throw new Error('useOnboarding must be used within an OnboardingProvider');
  }
  return context;
};
