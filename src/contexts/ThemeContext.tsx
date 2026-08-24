import React, { createContext, useContext, useEffect, ReactNode } from 'react';
import { useColorScheme as useNativeColorScheme, useWindowDimensions } from 'react-native';
import { useColorScheme as useNWColorScheme } from 'nativewind';
import { DisplayMode, DISPLAY_PROFILES, DisplayProfile } from '../theme/ageProfiles';
import { getColors } from '../theme/colors';
import { useAppStore } from '../theme/useAppStore';

// Re-export AgeProfile as DisplayMode for backward compat
export type AgeProfile = DisplayMode;
export type LayoutMode = 'compact' | 'standard' | 'expanded';

// Map legacy values to new DisplayMode
const legacyToDisplayMode = (input: string): DisplayMode => {
  const map: Record<string, DisplayMode> = {
    young: 'compact',
    adult: 'balanced',
    senior: 'expanded',
    compact: 'compact',
    balanced: 'balanced',
    expanded: 'expanded',
  };
  return map[input] ?? 'balanced';
};

interface ThemeContextProps {
  colorScheme: 'light' | 'dark';
  toggleColorScheme: () => void;
  setColorScheme: (scheme: 'light' | 'dark') => void;
  ageProfile: DisplayMode;
  setAgeProfile: (profile: string) => void;
  isHighContrast: boolean;
  setIsHighContrast: (active: boolean) => void;
  toggleHighContrast: () => void;
  fontSizeScale: number;
  setFontSizeScale: (scale: number) => void;
  layoutMode: LayoutMode;
  colors: ReturnType<typeof getColors>;
  displayProfile: DisplayProfile;
}

export const ThemeContext = createContext<ThemeContextProps | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { colorScheme: nwScheme, setColorScheme: setNWColorScheme } = useNWColorScheme();
  const systemColorScheme = useNativeColorScheme();
  const { width } = useWindowDimensions();
  
  const darkMode = useAppStore((s) => s.darkMode);
  const setStoreDarkMode = useAppStore((s) => s.setDarkMode);
  const storeAgeGroup = useAppStore((s) => s.ageGroup);
  const setStoreAgeGroup = useAppStore((s) => s.setAgeGroup);
  const storeProfile = useAppStore((s) => s.profile);

  const [isHighContrast, setIsHighContrast] = React.useState<boolean>(false);
  const [fontSizeScale, setFontSizeScale] = React.useState<number>(1.0);

  const layoutMode: LayoutMode = width < 360 ? 'compact' : width > 600 ? 'expanded' : 'standard';

  // Sync high contrast with profile
  useEffect(() => {
    if (storeProfile?.contrast === 'AAA') {
      setIsHighContrast(true);
    }
  }, [storeProfile]);

  // Sync font scale with profile
  useEffect(() => {
    if (storeProfile?.fontScale && typeof storeProfile.fontScale === 'number' && !isNaN(storeProfile.fontScale)) {
      setFontSizeScale(storeProfile.fontScale);
    }
  }, [storeProfile]);

  // Sincroniza com NativeWind
  useEffect(() => {
    const target = darkMode ? 'dark' : 'light';
    if (nwScheme !== target) {
      setNWColorScheme(target);
    }
  }, [darkMode, nwScheme, setNWColorScheme]);

  const toggleColorScheme = () => {
    const next = !darkMode;
    setStoreDarkMode(next);
    setNWColorScheme(next ? 'dark' : 'light');
  };

  const setColorScheme = (scheme: 'light' | 'dark') => {
    const isD = scheme === 'dark';
    setStoreDarkMode(isD);
    setNWColorScheme(scheme);
  };

  const setAgeProfile = (input: string) => {
    const resolved = legacyToDisplayMode(input);
    setStoreAgeGroup(resolved);
  };

  const toggleHighContrast = () => {
    setIsHighContrast((prev) => !prev);
  };

  const isDark = darkMode || nwScheme === 'dark';
  const activeColors = getColors(isDark);

  // Safe profile fallback
  const safeProfile: DisplayProfile = storeProfile && storeProfile.fontScale
    ? storeProfile
    : DISPLAY_PROFILES['balanced'];

  return (
    <ThemeContext.Provider
      value={{
        colorScheme: isDark ? 'dark' : 'light',
        toggleColorScheme,
        setColorScheme,
        ageProfile: storeAgeGroup,
        setAgeProfile,
        isHighContrast,
        setIsHighContrast,
        toggleHighContrast,
        fontSizeScale,
        setFontSizeScale,
        layoutMode,
        colors: activeColors,
        displayProfile: safeProfile,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
