import React, { useState } from 'react';
import { View, TouchableOpacity, ScrollView, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { safeHaptics } from '@/src/utils/haptics';
import { Type } from '@/src/components/ui/Type';
import { Button } from '@/src/components/ui/Button';
import { AppIcon } from '@/src/components/ui/AppIcon';
import { DISPLAY_PROFILES, DisplayMode } from '@/src/theme/ageProfiles';
import { useAppStore } from '@/src/theme/useAppStore';

/**
 * Tela 4/14 — Preferência de Visualização & Acessibilidade (Módulo A)
 * Permite ao usuário escolher o estilo visual de densidade e tamanho de fonte em tempo real.
 */
export default function AgeProfileScreen() {
  const router = useRouter();
  const currentAgeGroup = useAppStore((s) => s.ageGroup) || 'balanced';
  const setAgeGroup = useAppStore((s) => s.setAgeGroup);

  const [selectedMode, setSelectedMode] = useState<DisplayMode>(currentAgeGroup);

  const handleSelectGroup = (key: DisplayMode) => {
    safeHaptics.impact();
    setSelectedMode(key);
    setAgeGroup(key);
  };

  const handleContinue = () => {
    safeHaptics.impact(Haptics.ImpactFeedbackStyle.Medium);
    setAgeGroup(selectedMode);
    router.push('/(onboarding)/anamnesis');
  };

  const activeProfile = DISPLAY_PROFILES[selectedMode] || DISPLAY_PROFILES.balanced;

  return (
    <SafeAreaView className="flex-1 bg-slate-50 dark:bg-backgroundDark px-6">
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingTop: 20, paddingBottom: 32, flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Cabeçalho */}
        <View className="pb-3">
          <View className="bg-[#00995D]/10 dark:bg-slate-800 self-start px-3 py-1 rounded-full mb-2">
            <Text className="text-[#00995D] dark:text-[#B1D34B] font-bold text-xs">
              CONFORTO VISUAL & ACESSIBILIDADE
            </Text>
          </View>
          <Text className="text-2xl font-bold text-ink-900 dark:text-white">
            Como você prefere ver o app?
          </Text>
          <Text className="text-sm text-ink-500 mt-1">
            Escolha o tamanho de texto e espaçamento. O aplicativo se ajusta instantaneamente à sua preferência.
          </Text>
        </View>

        {/* PRÉVIA EM TEMPO REAL */}
        <View className="mb-4">
          <View className="flex-row items-center justify-between mb-1.5 px-1">
            <Text className="text-xs font-bold text-ink-500 uppercase tracking-wider">
              PRÉVIA INTERATIVA
            </Text>
            <View className="bg-[#00995D]/15 dark:bg-[#00995D]/25 px-2.5 py-0.5 rounded-full">
              <Text className="text-xs font-bold text-[#00995D] dark:text-[#B1D34B]">
                {activeProfile.label} · Escala {Math.round(activeProfile.fontScale * 100)}%
              </Text>
            </View>
          </View>

          {/* Cartão de Demonstração em Tempo Real */}
          <View
            className="bg-white dark:bg-cardDark border-2 border-[#00995D]/40 shadow-sm"
            style={{
              borderRadius: Math.round(activeProfile.cornerRadius),
              padding: Math.round(16 * activeProfile.spacingScale),
            }}
          >
            <View className="flex-row items-center gap-2.5 mb-2">
              <View
                className="rounded-full bg-[#00995D]/15 items-center justify-center"
                style={{
                  width: Math.round(32 * activeProfile.spacingScale),
                  height: Math.round(32 * activeProfile.spacingScale),
                }}
              >
                <AppIcon name="document" size={Math.round(16 * activeProfile.fontScale)} color="#00995D" />
              </View>
              <View className="flex-1">
                <Text
                  className="font-bold text-ink-900 dark:text-white"
                  style={{ fontSize: Math.round(16 * activeProfile.fontScale) }}
                >
                  Hemograma Completo · IA
                </Text>
                <Text
                  className="text-ink-500"
                  style={{ fontSize: Math.round(12 * activeProfile.fontScale) }}
                >
                  Exame de sangue recente
                </Text>
              </View>
            </View>

            <Text
              className="text-ink-700 dark:text-ink-300 mb-3"
              style={{
                fontSize: Math.round(14 * activeProfile.fontScale),
                lineHeight: Math.round(20 * activeProfile.fontScale),
              }}
            >
              Plaquetas e leucócitos dentro das faixas clínicas ideais de referência.
            </Text>

            <View className="flex-row items-center justify-between pt-2.5 border-t border-slate-100 dark:border-slate-800">
              <View className="flex-row items-center gap-1.5">
                <AppIcon name="score" size={Math.round(14 * activeProfile.fontScale)} color="#00995D" />
                <Text
                  className="font-bold text-[#00995D] dark:text-[#B1D34B]"
                  style={{ fontSize: Math.round(13 * activeProfile.fontScale) }}
                >
                  Score: 94/100 · Excelente
                </Text>
              </View>

              <View
                className="bg-[#00995D] px-4 items-center justify-center rounded-xl"
                style={{ height: Math.max(36, Math.round(activeProfile.touchTarget * 0.7)) }}
              >
                <Text
                  className="text-white font-bold"
                  style={{ fontSize: Math.round(13 * activeProfile.fontScale) }}
                >
                  Ver Laudo
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Opções de Seleção */}
        <View className="gap-3 mb-4">
          {(Object.keys(DISPLAY_PROFILES) as DisplayMode[]).map((key) => {
            const prof = DISPLAY_PROFILES[key];
            const isSelected = selectedMode === key;

            return (
              <TouchableOpacity
                key={key}
                activeOpacity={0.7}
                onPress={() => handleSelectGroup(key)}
                className={`p-4 flex-row items-center border-2 ${
                  isSelected
                    ? 'border-[#00995D] bg-[#00995D]/5 dark:bg-[#00995D]/10 shadow-sm'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-cardDark'
                }`}
                style={{ borderRadius: Math.round(prof.cornerRadius) }}
              >
                {/* Visual Density Badge */}
                <View
                  className="items-center justify-center mr-3.5 rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm"
                  style={{
                    width: 58,
                    height: 58,
                    padding: Math.round(6 * prof.spacingScale),
                  }}
                >
                  <Text
                    className="font-bold text-center text-[#00995D] dark:text-[#B1D34B]"
                    style={{ fontSize: Math.round(14 * prof.fontScale) }}
                  >
                    Aa
                  </Text>
                  <Text
                    className="text-ink-400 text-center font-medium"
                    style={{ fontSize: Math.round(10 * prof.fontScale) }}
                  >
                    {Math.round(prof.fontScale * 100)}%
                  </Text>
                </View>

                <View className="flex-1 pr-2">
                  <Text
                    className="font-bold text-ink-900 dark:text-white"
                    style={{ fontSize: Math.round(16 * (isSelected ? prof.fontScale : 1)) }}
                  >
                    {prof.label}
                  </Text>
                  <Text
                    className="text-ink-500 mt-0.5"
                    style={{ fontSize: Math.round(12 * (isSelected ? prof.fontScale : 1)) }}
                  >
                    {prof.subtitle}
                  </Text>
                </View>

                {/* Radio Indicator */}
                <View
                  className={`w-6 h-6 rounded-full border-2 items-center justify-center ${
                    isSelected
                      ? 'border-[#00995D] bg-[#00995D]'
                      : 'border-slate-300 dark:border-slate-600'
                  }`}
                >
                  {isSelected && <View className="w-2.5 h-2.5 bg-white rounded-full" />}
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Botão de Avançar */}
        <View className="mt-auto pt-4">
          <Button
            label="Continuar para Anamnese"
            onPress={handleContinue}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
