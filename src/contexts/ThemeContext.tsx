import React, { createContext, useContext, useEffect, ReactNode } from 'react';
import { useColorScheme as useNativeColorScheme, useWindowDimensions } from 'react-native';
import { useColorScheme as useNWColorScheme } from 'nativewind';
import { AgeProfile } from '../theme/typography';
import { getColors } from '../theme/colors';
import { useAppStore } from '../theme/useAppStore';

export type LayoutMode = 'compact' | 'standard' | 'expanded';

interface ThemeContextProps {
  colorScheme: 'light' | 'dark';
  toggleColorScheme: () => void;
  setColorScheme: (scheme: 'light' | 'dark') => void;
  ageProfile: AgeProfile;
  setAgeProfile: (profile: AgeProfile) => void;
  isHighContrast: boolean;
  setIsHighContrast: (active: boolean) => void;
  toggleHighContrast: () => void;
  fontSizeScale: number;
  setFontSizeScale: (scale: number) => void;
  layoutMode: LayoutMode;
  colors: ReturnType<typeof getColors>;
}

export const ThemeContext = createContext<ThemeContextProps | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { colorScheme: nwScheme, setColorScheme: setNWColorScheme } = useNWColorScheme();
  const systemColorScheme = useNativeColorScheme();
  const { width } = useWindowDimensions();
  
  const darkMode = useAppStore((s) => s.darkMode);
  const setStoreDarkMode = useAppStore((s) => s.setDarkMode);

  const [ageProfile, setAgeProfile] = React.useState<AgeProfile>('adult');
  const [isHighContrast, setIsHighContrast] = React.useState<boolean>(false);
  const [fontSizeScale, setFontSizeScale] = React.useState<number>(1.0);

  const layoutMode: LayoutMode = width < 360 ? 'compact' : width > 600 ? 'expanded' : 'standard';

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

  const toggleHighContrast = () => {
    setIsHighContrast((prev) => !prev);
  };

  const isDark = darkMode || nwScheme === 'dark';
  const activeColors = getColors(isDark);

  return (
    <ThemeContext.Provider
      value={{
        colorScheme: isDark ? 'dark' : 'light',
        toggleColorScheme,
        setColorScheme,
        ageProfile,
        setAgeProfile,
        isHighContrast,
        setIsHighContrast,
        toggleHighContrast,
        fontSizeScale,
        setFontSizeScale,
        layoutMode,
        colors: activeColors,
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
