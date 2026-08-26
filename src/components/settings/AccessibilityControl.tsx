import React, { memo, useCallback, useState, useTransition } from 'react';
import { View, Text, Pressable, Switch } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@/src/contexts/ThemeContext';
import { safeHaptics } from '@/src/utils/haptics';

interface FontOption {
  label: string;
  scale: number;
}

const FONT_OPTIONS: FontOption[] = [
  { label: 'Compacto', scale: 0.9 },
  { label: 'Padrão', scale: 1.0 },
  { label: 'Ampliado', scale: 1.15 },
  { label: 'Máximo', scale: 1.3 },
];

interface FontPillProps {
  opt: FontOption;
  isSelected: boolean;
  isHighContrast: boolean;
  onSelect: (scale: number) => void;
}

const FontOptionPill = memo(({ opt, isSelected, isHighContrast, onSelect }: FontPillProps) => {
  return (
    <Pressable
      onPress={() => onSelect(opt.scale)}
      className={`px-4 py-2.5 rounded-full border-2 active:opacity-80 ${
        isSelected
          ? isHighContrast
            ? 'bg-yellow-400 border-yellow-400'
            : 'bg-[#00995D] border-[#00995D]'
          : isHighContrast
            ? 'bg-gray-900 border-gray-600'
            : 'bg-gray-100 dark:bg-gray-800 border-gray-300 dark:border-gray-600'
      }`}
    >
      <Text
        className={`font-semibold text-sm ${
          isSelected
            ? isHighContrast
              ? 'text-black'
              : 'text-white'
            : isHighContrast
              ? 'text-white'
              : 'text-gray-800 dark:text-gray-200'
        }`}
      >
        {opt.label}
      </Text>
    </Pressable>
  );
});

FontOptionPill.displayName = 'FontOptionPill';

export default function AccessibilityControl() {
  const { t } = useTranslation();
  const { isHighContrast, setIsHighContrast, fontSizeScale, setFontSizeScale } = useTheme();

  const [optimisticScale, setOptimisticScale] = useState<number>(fontSizeScale);
  const [, startTransition] = useTransition();

  // Sync if context scale changes
  React.useEffect(() => {
    setOptimisticScale(fontSizeScale);
  }, [fontSizeScale]);

  const handleFontSelect = useCallback(
    (scale: number) => {
      safeHaptics.selection();
      setOptimisticScale(scale);
      startTransition(() => {
        setFontSizeScale(scale);
      });
    },
    [setFontSizeScale]
  );

  const toggleHighContrastSwitch = useCallback(
    (value: boolean) => {
      safeHaptics.selection();
      setIsHighContrast(value);
    },
    [setIsHighContrast]
  );

  return (
    <View
      className={`p-5 rounded-3xl mb-4 ${
        isHighContrast
          ? 'bg-black border-4 border-yellow-400'
          : 'bg-white dark:bg-cardDark shadow-sm border border-gray-200 dark:border-gray-700'
      }`}
    >
      <Text
        className={`font-bold text-lg mb-4 ${
          isHighContrast ? 'text-yellow-400' : 'text-[#005C40] dark:text-white'
        }`}
      >
        Acessibilidade & Leitura
      </Text>

      <Text
        className={`font-semibold text-sm mb-3 ${
          isHighContrast ? 'text-white' : 'text-gray-700 dark:text-gray-300'
        }`}
      >
        Tamanho da Fonte
      </Text>

      <View className="flex-row flex-wrap gap-2 mb-6">
        {FONT_OPTIONS.map((opt) => (
          <FontOptionPill
            key={opt.label}
            opt={opt}
            isSelected={optimisticScale === opt.scale}
            isHighContrast={isHighContrast}
            onSelect={handleFontSelect}
          />
        ))}
      </View>

      <View className="flex-row items-center justify-between mb-6 pt-2 border-t border-gray-200 dark:border-gray-800">
        <View className="flex-1 mr-4">
          <Text
            className={`font-bold text-base ${
              isHighContrast ? 'text-yellow-400' : 'text-[#005C40] dark:text-white'
            }`}
          >
            Alto Contraste
          </Text>
          <Text
            className={`text-xs mt-0.5 ${
              isHighContrast ? 'text-gray-300' : 'text-gray-500 dark:text-gray-400'
            }`}
          >
            Aumenta a nitidez visual e a distinção de bordas
          </Text>
        </View>
        <Switch
          trackColor={{ false: '#9CA3AF', true: '#B1D34B' }}
          thumbColor={isHighContrast ? '#00995D' : '#F3F4F6'}
          onValueChange={toggleHighContrastSwitch}
          value={isHighContrast}
        />
      </View>

      <View
        className={`p-4 rounded-2xl border-2 ${
          isHighContrast
            ? 'bg-gray-950 border-yellow-400'
            : 'bg-[#FDFBF7] dark:bg-[#0F1A15] border-gray-200 dark:border-gray-700'
        }`}
      >
        <Text
          className={`text-xs font-semibold mb-1 uppercase tracking-wider ${
            isHighContrast ? 'text-yellow-400' : 'text-gray-500'
          }`}
        >
          Exemplo de Escala em Tempo Real
        </Text>
        <Text
          className={`font-medium ${
            isHighContrast ? 'text-white' : 'text-gray-900 dark:text-white'
          }`}
          style={{ fontSize: 16 * optimisticScale }}
        >
          {t('settings.sampleText', 'Ajustamos a interface para seu melhor conforto visual.')}
        </Text>
      </View>
    </View>
  );
}
