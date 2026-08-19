import React, { useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import * as Haptics from 'expo-haptics';
import ProgressBar from '../ui/ProgressBar';
import { AppIcon } from '../ui/AppIcon';

export const HydrationWidgetModule: React.FC = () => {
  const [glasses, setGlasses] = useState(6);
  const target = 15;

  const addGlass = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setGlasses((prev) => Math.min(target, prev + 1));
  };

  const progress = glasses / target;

  return (
    <View className="flex-1 justify-between py-1 overflow-hidden">
      <View className="flex-row items-baseline justify-between mb-1">
        <Text className="text-2xl font-bold text-[#005C40] dark:text-[#BAE6FD] font-inter" numberOfLines={1}>
          {glasses} <Text className="text-[11px] font-normal text-gray-500">/ {target} copos</Text>
        </Text>
        <Text className="text-xs text-[#00995D] font-bold font-inter ml-1">
          {Math.round(progress * 100)}%
        </Text>
      </View>

      <View className="my-1.5">
        <ProgressBar progress={progress} color="#00995D" height={7} />
      </View>

      <Pressable
        onPress={addGlass}
        className="mt-1 bg-[#00995D]/10 active:bg-[#00995D]/20 py-1.5 px-2.5 rounded-xl flex-row items-center justify-center gap-1 border border-[#00995D]/30"
      >
        <AppIcon name="water" size={13} color="#005C40" />
        <Text className="text-[11px] font-bold text-[#005C40] dark:text-[#B1D34B] font-inter" numberOfLines={1}>
          +1 Copo (200ml)
        </Text>
      </Pressable>
    </View>
  );
};
