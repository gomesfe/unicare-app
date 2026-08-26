import React, { createContext, useContext, useEffect, ReactNode } from 'react';
import { useColorScheme as useNativeColorScheme, useWindowDimensions } from 'react-native';
import { useColorScheme as useNWColorScheme } from 'nativewind';
import { DisplayMode, DISPLAY_PROFILES, DisplayProfile } from '../theme/ageProfiles';
import { getColors } from '../theme/colors';
import { useAppStore } from '../theme/useAppStore';

export type AgeProfile = DisplayMode;
export type LayoutMode = 'compact' | 'standard' | 'expanded';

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
  const { width } = useWindowDimensions();

  const darkMode = useAppStore((s) => s.darkMode);
  const setStoreDarkMode = useAppStore((s) => s.setDarkMode);
  const storeAgeGroup = useAppStore((s) => s.ageGroup);
  const setStoreAgeGroup = useAppStore((s) => s.setAgeGroup);
  const storeProfile = useAppStore((s) => s.profile);
  const fontSizeScale = useAppStore((s) => s.fontScale);
  const isHighContrast = useAppStore((s) => s.isHighContrast);
  const setFontOverride = useAppStore((s) => s.setFontOverride);

  const layoutMode: LayoutMode = React.useMemo(
    () => (width < 360 ? 'compact' : width > 600 ? 'expanded' : 'standard'),
    [width]
  );

  // Sync NativeWind color scheme
  useEffect(() => {
    const target = darkMode ? 'dark' : 'light';
    if (nwScheme !== target) {
      setNWColorScheme(target);
    }
  }, [darkMode, nwScheme, setNWColorScheme]);

  const toggleColorScheme = React.useCallback(() => {
    const next = !darkMode;
    setStoreDarkMode(next);
    setNWColorScheme(next ? 'dark' : 'light');
  }, [darkMode, setStoreDarkMode, setNWColorScheme]);

  const setColorScheme = React.useCallback((scheme: 'light' | 'dark') => {
    const isD = scheme === 'dark';
    setStoreDarkMode(isD);
    setNWColorScheme(scheme);
  }, [setStoreDarkMode, setNWColorScheme]);

  const setAgeProfile = React.useCallback((input: string) => {
    const resolved = legacyToDisplayMode(input);
    setStoreAgeGroup(resolved);
  }, [setStoreAgeGroup]);

  const toggleHighContrast = React.useCallback(() => {
    // No-op or toggle if custom contrast is set
  }, []);

  const handleSetIsHighContrast = React.useCallback((_active: boolean) => {
    // Handled via profile
  }, []);

  const handleSetFontSizeScale = React.useCallback((scale: number) => {
    setFontOverride(scale);
  }, [setFontOverride]);

  const isDark = darkMode || nwScheme === 'dark';
  const activeColors = React.useMemo(() => getColors(isDark), [isDark]);

  const safeProfile: DisplayProfile = React.useMemo(() => {
    return storeProfile && typeof storeProfile.fontScale === 'number' && !isNaN(storeProfile.fontScale)
      ? storeProfile
      : DISPLAY_PROFILES['balanced'];
  }, [storeProfile]);

  const contextValue = React.useMemo<ThemeContextProps>(
    () => ({
      colorScheme: isDark ? 'dark' : 'light',
      toggleColorScheme,
      setColorScheme,
      ageProfile: storeAgeGroup,
      setAgeProfile,
      isHighContrast,
      setIsHighContrast: handleSetIsHighContrast,
      toggleHighContrast,
      fontSizeScale,
      setFontSizeScale: handleSetFontSizeScale,
      layoutMode,
      colors: activeColors,
      displayProfile: safeProfile,
    }),
    [
      isDark,
      toggleColorScheme,
      setColorScheme,
      storeAgeGroup,
      setAgeProfile,
      isHighContrast,
      handleSetIsHighContrast,
      toggleHighContrast,
      fontSizeScale,
      handleSetFontSizeScale,
      layoutMode,
      activeColors,
      safeProfile,
    ]
  );

  return (
    <ThemeContext.Provider value={contextValue}>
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
