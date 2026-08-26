import React, { useEffect } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { useAppStore } from '@/src/theme/useAppStore';

/**
 * Ponto de entrada da navegação inicial após a SplashScreen animada.
 * Redireciona para Home (se onboarding/login concluído) ou Welcome.
 */
export default function IndexScreen() {
  const router = useRouter();
  const onboardingDone = useAppStore((s) => s.onboardingDone);

  useEffect(() => {
    if (onboardingDone) {
      router.replace('/(tabs)/home');
    } else {
      router.replace('/welcome');
    }
  }, [onboardingDone, router]);

  return (
    <View className="flex-1 bg-[#01905C] items-center justify-center">
      <ActivityIndicator size="small" color="#FFFFFF" />
    </View>
  );
}
