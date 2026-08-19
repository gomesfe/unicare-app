import React from 'react';
import { View, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  FadeInUp,
} from 'react-native-reanimated';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { Type } from '@/src/components/ui/Type';
import { Button } from '@/src/components/ui/Button';
import { DISPLAY_PROFILES, DisplayMode } from '@/src/theme/ageProfiles';
import { useAppStore } from '@/src/theme/useAppStore';

/**
 * Tela 4/14 — Preferência de Visualização & Acessibilidade (Módulo A)
 * Permite ao usuário escolher o estilo visual de densidade e tamanho de fonte de forma não-etarista e inclusiva.
 */
export default function AgeProfileScreen() {
  const router = useRouter();
  const ageGroup = useAppStore((s) => s.ageGroup);
  const setAgeGroup = useAppStore((s) => s.setAgeGroup);

  const handleContinue = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    router.push('/(onboarding)/anamnesis');
  };

  const handleSelectGroup = (key: DisplayMode) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setAgeGroup(key);
  };

  return (
    <SafeAreaView className="flex-1 bg-slate-50 dark:bg-backgroundDark px-6">
      <View className="pt-6 pb-4">
        <View className="bg-[#00995D]/10 dark:bg-slate-800 self-start px-3 py-1 rounded-full mb-2">
          <Type variant="caption" color="text-[#00995D] dark:text-[#B1D34B]" weight="bold">
            CONFORTO VISUAL & ACESSIBILIDADE
          </Type>
        </View>
        <Type variant="h1" weight="bold">Como você prefere ver o app?</Type>
        <Type variant="body" color="text-ink-500" className="mt-1.5">
          Escolha o tamanho de texto e a densidade de tela que melhor se adapta à sua leitura. Você pode alterar a qualquer momento.
        </Type>
      </View>

      <View className="gap-3.5 mt-2">
        {(Object.keys(DISPLAY_PROFILES) as DisplayMode[]).map((key, i) => (
          <DisplayModeCard
            key={key}
            mode={key}
            selected={ageGroup === key}
            onPress={() => handleSelectGroup(key)}
            index={i}
          />
        ))}
      </View>

      <View className="mt-auto pb-8 pt-4">
        <Button label="Continuar para Anamnese" onPress={handleContinue} />
      </View>
    </SafeAreaView>
  );
}

function DisplayModeCard({
  mode,
  selected,
  onPress,
  index,
}: {
  mode: DisplayMode;
  selected: boolean;
  onPress: () => void;
  index: number;
}) {
  const profile = DISPLAY_PROFILES[mode];
  const scale = useSharedValue(1);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View entering={FadeInUp.delay(index * 90).duration(360)}>
      <Animated.View style={animStyle}>
        <Pressable
          onPressIn={() => (scale.value = withSpring(0.98))}
          onPressOut={() => (scale.value = withSpring(1))}
          onPress={onPress}
          className={`rounded-3xl border-2 p-4 flex-row items-center ${
            selected
              ? 'border-[#00995D] bg-white dark:bg-cardDark shadow-md shadow-black/5'
              : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-cardDark'
          }`}
        >
          {/* Preview miniatura da densidade visual resultante */}
          <View
            className="bg-slate-100 dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 items-center justify-center mr-4 shadow-sm"
            style={{ width: 76, height: 76, padding: 8 * profile.spacingScale }}
          >
            <View
              className="bg-[#00995D] rounded-full mb-2"
              style={{ width: 28 * profile.fontScale, height: 5 * profile.fontScale }}
            />
            <View
              className="bg-slate-300 dark:bg-slate-600 rounded-full mb-1.5 w-full"
              style={{ height: 4 * profile.fontScale }}
            />
            <View
              className="bg-slate-300 dark:bg-slate-600 rounded-full w-2/3"
              style={{ height: 4 * profile.fontScale }}
            />
          </View>

          <View className="flex-1">
            <Type variant="h3" weight="bold">{profile.label}</Type>
            <Type variant="caption" color="text-ink-500" className="mt-0.5">
              {profile.subtitle}
            </Type>
          </View>

          <View
            className={`w-6 h-6 rounded-full border-2 items-center justify-center ${
              selected ? 'border-[#00995D] bg-[#00995D]' : 'border-slate-300 dark:border-slate-600'
            }`}
          >
            {selected && <View className="w-2.5 h-2.5 bg-white rounded-full" />}
          </View>
        </Pressable>
      </Animated.View>
    </Animated.View>
  );
}
