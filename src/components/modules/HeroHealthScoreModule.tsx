import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { HealthScoreGauge } from '../health/HealthScoreGauge';
import { healthScore } from '@/src/data/mockData';
import { AppIcon } from '../ui/AppIcon';

export const HeroHealthScoreModule: React.FC = () => {
  const router = useRouter();

  return (
    <View className="items-center py-2">
      <HealthScoreGauge
        score={healthScore.current}
        maxScore={healthScore.maxScore}
        points={healthScore.points}
        segments={healthScore.systems}
        size={190}
      />
      <Pressable
        onPress={() => router.push('/score')}
        className="mt-3 bg-[#00995D]/10 dark:bg-[#00995D]/20 px-4 py-1.5 rounded-full border border-[#00995D]/30 flex-row items-center gap-1"
      >
        <Text className="text-xs font-bold text-[#005C40] dark:text-[#B1D34B] font-inter">
          Ver detalhes dos 6 sistemas
        </Text>
        <AppIcon name="chevron-right" size={14} color="#005C40" />
      </Pressable>
    </View>
  );
};
