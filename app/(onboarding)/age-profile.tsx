import React, { useState, useCallback, memo } from 'react';
import { View, TouchableOpacity, ScrollView, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { safeHaptics } from '@/src/utils/haptics';
import { Button } from '@/src/components/ui/Button';
import { AppIcon } from '@/src/components/ui/AppIcon';
import { DISPLAY_PROFILES, DisplayMode, DisplayProfile } from '@/src/theme/ageProfiles';
import { useAppStore } from '@/src/theme/useAppStore';

/**
 * Preview Card de exemplo estático com base na opção selecionada
 */
const PreviewCard = memo(({ profile }: { profile: DisplayProfile }) => {
  return (
    <View className="mb-4">
      <View className="flex-row items-center justify-between mb-1.5 px-1">
        <Text className="text-xs font-bold text-ink-500 uppercase tracking-wider">
          PRÉVIA INTERATIVA
        </Text>
        <View className="bg-[#00995D]/15 dark:bg-[#00995D]/25 px-2.5 py-0.5 rounded-full">
          <Text className="text-xs font-bold text-[#00995D] dark:text-[#B1D34B]">
            {profile.label} · Escala {Math.round(profile.fontScale * 100)}%
          </Text>
        </View>
      </View>

      <View
        className="bg-white dark:bg-cardDark border-2 border-[#00995D]/40 shadow-sm rounded-2xl p-4"
      >
        <View className="flex-row items-center gap-2.5 mb-2">
          <View className="w-8 h-8 rounded-full bg-[#00995D]/15 items-center justify-center">
            <AppIcon name="document" size={16} color="#00995D" />
          </View>
          <View className="flex-1">
            <Text className="font-bold text-base text-ink-900 dark:text-white">
              Hemograma Completo · IA
            </Text>
            <Text className="text-xs text-ink-500">
              Exame de sangue recente
            </Text>
          </View>
        </View>

        <Text className="text-sm text-ink-700 dark:text-ink-300 mb-3 leading-5">
          Plaquetas e leucócitos dentro das faixas clínicas ideais de referência.
        </Text>

        <View className="flex-row items-center justify-between pt-2.5 border-t border-slate-100 dark:border-slate-800">
          <View className="flex-row items-center gap-1.5">
            <AppIcon name="score" size={14} color="#00995D" />
            <Text className="font-bold text-xs text-[#00995D] dark:text-[#B1D34B]">
              Score: 94/100 · Excelente
            </Text>
          </View>

          <View className="bg-[#00995D] px-4 py-2 items-center justify-center rounded-xl">
            <Text className="text-white font-bold text-xs">
              Ver Laudo
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
});

PreviewCard.displayName = 'PreviewCard';

/**
 * Item de Opção de Perfil memoizado — manipulação ultra-rápida de radio button
 */
interface OptionProps {
  modeKey: DisplayMode;
  prof: DisplayProfile;
  isSelected: boolean;
  onSelect: (key: DisplayMode) => void;
}

const ProfileOptionCard = memo(({ modeKey, prof, isSelected, onSelect }: OptionProps) => {
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={() => onSelect(modeKey)}
      className={`p-4 flex-row items-center border-2 rounded-2xl ${
        isSelected
          ? 'border-[#00995D] bg-[#00995D]/5 dark:bg-[#00995D]/10 shadow-sm'
          : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-cardDark'
      }`}
    >
      <View className="w-14 h-14 items-center justify-center mr-3.5 rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">
        <Text className="font-bold text-center text-sm text-[#00995D] dark:text-[#B1D34B]">
          Aa
        </Text>
        <Text className="text-ink-400 text-center font-medium text-[10px]">
          {Math.round(prof.fontScale * 100)}%
        </Text>
      </View>

      <View className="flex-1 pr-2">
        <Text className="font-bold text-base text-ink-900 dark:text-white">
          {prof.label}
        </Text>
        <Text className="text-xs text-ink-500 mt-0.5">
          {prof.subtitle}
        </Text>
      </View>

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
});

ProfileOptionCard.displayName = 'ProfileOptionCard';

const DISPLAY_MODE_KEYS = Object.keys(DISPLAY_PROFILES) as DisplayMode[];

/**
 * Tela 4/14 — Preferência de Visualização & Acessibilidade (Módulo A)
 * Otimizada: A seleção visual é 100% local (0ms). A escala global só é aplicada ao clicar em Continuar.
 */
export default function AgeProfileScreen() {
  const router = useRouter();
  const currentAgeGroup = useAppStore((s) => s.ageGroup) || 'balanced';
  const setAgeGroup = useAppStore((s) => s.setAgeGroup);

  // Estado local puro para marcação visual do botão de rádio
  const [selectedMode, setSelectedMode] = useState<DisplayMode>(currentAgeGroup);

  const handleSelectGroup = useCallback((key: DisplayMode) => {
    safeHaptics.impact();
    // Atualização visual local imediata sem disparar re-render global
    setSelectedMode(key);
  }, []);

  const handleContinue = useCallback(() => {
    safeHaptics.impact(Haptics.ImpactFeedbackStyle.Medium);
    // Aplicação global e gravação definitiva da escala apenas ao avançar
    setAgeGroup(selectedMode);
    router.push('/(onboarding)/anamnesis');
  }, [selectedMode, setAgeGroup, router]);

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
            Escolha o tamanho de texto e espaçamento que preferir.
          </Text>
        </View>

        {/* PRÉVIA ESTÁTICA */}
        <PreviewCard profile={activeProfile} />

        {/* Opções de Seleção */}
        <View className="gap-3 mb-4">
          {DISPLAY_MODE_KEYS.map((key) => (
            <ProfileOptionCard
              key={key}
              modeKey={key}
              prof={DISPLAY_PROFILES[key]}
              isSelected={selectedMode === key}
              onSelect={handleSelectGroup}
            />
          ))}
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
