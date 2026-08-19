import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@/src/contexts/ThemeContext';
import * as Haptics from 'expo-haptics';

export default function AgeProfileSelector() {
  const { t } = useTranslation();
  const { ageProfile, setAgeProfile, isHighContrast } = useTheme();

  const profiles: { id: 'young' | 'adult' | 'senior'; label: string; desc: string; icon: string }[] = [
    { id: 'adult', label: 'Tela Padrão', desc: 'Layout balanceado e leitura confortável', icon: '⚙️' },
    { id: 'senior', label: 'Tela Ampliada', desc: 'Fontes expandidas, alto contraste e botões amplos', icon: '🔍' },
    { id: 'young', label: 'Tela Compacta', desc: 'Layout compacto e alta densidade de dados', icon: '📱' },
  ];

  const handleSelect = (id: 'young' | 'adult' | 'senior') => {
    Haptics.selectionAsync();
    setAgeProfile(id);
  };

  return (
    <View className={`p-5 rounded-3xl mb-4 ${isHighContrast ? 'bg-black border-4 border-yellow-400' : 'bg-white dark:bg-cardDark shadow-sm border border-gray-200 dark:border-gray-700'}`}>
      <Text className={`font-bold text-lg mb-4 ${isHighContrast ? 'text-yellow-400' : 'text-[#005C40] dark:text-white'}`}>
        {t('settings.visualTitle', 'Perfil Visual de Exibição')}
      </Text>
      
      <View className="gap-3">
        {profiles.map((profile) => {
          const isSelected = ageProfile === profile.id;
          return (
            <Pressable
              key={profile.id}
              onPress={() => handleSelect(profile.id)}
              className={`flex-row items-center p-4 rounded-2xl border-2 ${
                isSelected
                  ? isHighContrast
                    ? 'bg-yellow-400/20 border-yellow-400'
                    : 'bg-[#00995D]/10 border-[#00995D]'
                  : isHighContrast
                    ? 'bg-gray-900 border-gray-700'
                    : 'bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700'
              }`}
            >
              <View className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-700 items-center justify-center mr-3 border border-black/5">
                <Text className="text-xl">{profile.icon}</Text>
              </View>
              <View className="flex-1 mr-2">
                <Text
                  className={`font-bold text-base ${
                    isSelected
                      ? isHighContrast
                        ? 'text-yellow-400'
                        : 'text-[#00995D]'
                      : isHighContrast
                        ? 'text-white'
                        : 'text-gray-900 dark:text-white'
                  }`}
                >
                  {profile.label}
                </Text>
                <Text className={`text-xs mt-0.5 ${isHighContrast ? 'text-gray-300' : 'text-gray-500 dark:text-gray-400'}`}>
                  {profile.desc}
                </Text>
              </View>
              {isSelected && (
                <View className={`w-6 h-6 rounded-full items-center justify-center ${isHighContrast ? 'bg-yellow-400' : 'bg-[#00995D]'}`}>
                  <Text className={`text-xs font-bold ${isHighContrast ? 'text-black' : 'text-white'}`}>✓</Text>
                </View>
              )}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
