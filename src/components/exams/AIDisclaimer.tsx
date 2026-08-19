import React from 'react';
import { View, Text } from 'react-native';
import { useTranslation } from 'react-i18next';

export default function AIDisclaimer() {
  const { t } = useTranslation();

  return (
    <View className="rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/50 p-4 flex-row items-start mb-6">
      <Text className="text-xl mr-3">⚠️</Text>
      <View className="flex-1">
        <Text className="font-bold text-amber-800 dark:text-amber-300">
          {t('examResult.disclaimerTitle', 'Aviso da IA')}
        </Text>
        <Text className="text-xs text-amber-700 dark:text-amber-400 mt-1 leading-relaxed">
          {t(
            'examResult.disclaimerText',
            'Esta é uma análise gerada por inteligência artificial e não substitui a avaliação de um profissional de saúde. Consulte sempre seu médico para um diagnóstico correto.'
          )}
        </Text>
      </View>
    </View>
  );
}
