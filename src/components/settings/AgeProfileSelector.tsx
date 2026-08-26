import React, { memo, useCallback, useState, useTransition } from 'react';
import { View, Text, Pressable } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@/src/contexts/ThemeContext';
import { AppIcon, IconName } from '@/src/components/ui/AppIcon';
import { safeHaptics } from '@/src/utils/haptics';

interface ProfileOption {
  id: string;
  label: string;
  desc: string;
  icon: IconName;
}

const PROFILES: ProfileOption[] = [
  { id: 'balanced', label: 'Modo Equilibrado (Padrão)', desc: 'Layout balanceado e leitura confortável', icon: 'settings' },
  { id: 'expanded', label: 'Modo Ampliado (Acessibilidade)', desc: 'Fontes grandes, alto contraste e botões amplos', icon: 'sun' },
  { id: 'compact', label: 'Modo Compacto', desc: 'Layout compacto e alta densidade de dados', icon: 'flash' as IconName },
];

interface ProfileItemProps {
  profile: ProfileOption;
  isSelected: boolean;
  isHighContrast: boolean;
  onSelect: (id: string) => void;
}

const ProfileItem = memo(({ profile, isSelected, isHighContrast, onSelect }: ProfileItemProps) => {
  return (
    <Pressable
      onPress={() => onSelect(profile.id)}
      className={`flex-row items-center p-4 rounded-2xl border-2 active:opacity-80 ${
        isSelected
          ? isHighContrast
            ? 'bg-yellow-400/20 border-yellow-400'
            : 'bg-[#00995D]/10 border-[#00995D]'
          : isHighContrast
            ? 'bg-gray-900 border-gray-700'
            : 'bg-[#F4FBF7] dark:bg-[#0F1512] border-gray-200 dark:border-gray-800'
      }`}
    >
      <View
        className={`w-10 h-10 rounded-2xl items-center justify-center mr-3 ${
          isSelected ? 'bg-[#00995D]' : 'bg-gray-100 dark:bg-gray-800'
        }`}
      >
        <AppIcon name={profile.icon} size={18} color={isSelected ? '#FFFFFF' : '#005C40'} />
      </View>
      <View className="flex-1 mr-2">
        <Text
          className={`font-bold text-sm font-inter ${
            isSelected
              ? isHighContrast
                ? 'text-yellow-400'
                : 'text-[#005C40]'
              : isHighContrast
                ? 'text-white'
                : 'text-gray-900 dark:text-white'
          }`}
          numberOfLines={1}
        >
          {profile.label}
        </Text>
        <Text
          className={`text-xs mt-0.5 font-inter ${
            isHighContrast ? 'text-gray-300' : 'text-gray-500 dark:text-gray-400'
          }`}
          numberOfLines={2}
        >
          {profile.desc}
        </Text>
      </View>
      {isSelected && (
        <View
          className={`w-6 h-6 rounded-full items-center justify-center ${
            isHighContrast ? 'bg-yellow-400' : 'bg-[#00995D]'
          }`}
        >
          <AppIcon name="check" size={14} color={isHighContrast ? '#000000' : '#FFFFFF'} />
        </View>
      )}
    </Pressable>
  );
});

ProfileItem.displayName = 'ProfileItem';

export default function AgeProfileSelector() {
  const { t } = useTranslation();
  const { ageProfile, setAgeProfile, isHighContrast } = useTheme();

  const [optimisticProfile, setOptimisticProfile] = useState<string>(ageProfile);
  const [, startTransition] = useTransition();

  // Sync if context updates externally
  React.useEffect(() => {
    setOptimisticProfile(ageProfile);
  }, [ageProfile]);

  const handleSelect = useCallback(
    (id: string) => {
      safeHaptics.selection();
      setOptimisticProfile(id);
      startTransition(() => {
        setAgeProfile(id);
      });
    },
    [setAgeProfile]
  );

  return (
    <View
      className={`p-5 rounded-3xl mb-4 ${
        isHighContrast
          ? 'bg-black border-4 border-yellow-400'
          : 'bg-white dark:bg-[#16241D] shadow-sm border border-gray-200 dark:border-gray-800'
      }`}
    >
      <Text
        className={`font-bold text-base mb-1 font-inter ${
          isHighContrast ? 'text-yellow-400' : 'text-[#005C40] dark:text-white'
        }`}
      >
        {t('settings.visualTitle', 'Perfil Visual de Exibição')}
      </Text>
      <Text
        className={`text-xs mb-4 font-inter ${
          isHighContrast ? 'text-gray-300' : 'text-gray-500 dark:text-gray-400'
        }`}
      >
        Escolha como prefere visualizar o conteúdo do app
      </Text>

      <View className="gap-2.5">
        {PROFILES.map((profile) => (
          <ProfileItem
            key={profile.id}
            profile={profile}
            isSelected={optimisticProfile === profile.id}
            isHighContrast={isHighContrast}
            onSelect={handleSelect}
          />
        ))}
      </View>
    </View>
  );
}
