import React from 'react';
import { View, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { HealthScoreGauge } from '../health/HealthScoreGauge';
import { healthScore } from '@/src/data/mockData';
import { AppIcon } from '../ui/AppIcon';
import { Type } from '../ui/Type';

interface HeroHealthScoreModuleProps {
  size?: number;
}

/**
 * Anel de progresso segmentado por sistema do corpo — o "hero" visual do
 * Health Score, usado no topo da Home e no detalhe (/score).
 */
export const HeroHealthScoreModule: React.FC<HeroHealthScoreModuleProps> = ({ size = 224 }) => {
  const router = useRouter();

  return (
    <View className="items-center py-2">
      <HealthScoreGauge
        score={82}
        maxScore={100}
        points={healthScore.points}
        segments={healthScore.systems}
        size={size}
      />
      <Pressable
        onPress={() => router.push('/(tabs)/score')}
        className="mt-3 bg-[#00995D]/10 dark:bg-[#00995D]/20 px-4 py-1.5 rounded-pill flex-row items-center gap-1 active:opacity-75"
      >
        <Type variant="caption" weight="bold" color="text-[#005C40] dark:text-[#B1D34B]">
          Ver detalhes dos 6 sistemas
        </Type>
        <AppIcon name="chevron-right" size={14} color="#005C40" />
      </Pressable>
    </View>
  );
};
