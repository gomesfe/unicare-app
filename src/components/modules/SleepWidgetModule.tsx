import React from 'react';
import { View, Text } from 'react-native';
import { ProgressBar } from '../ui/ProgressBar';
import { AppIcon } from '../ui/AppIcon';

export const SleepWidgetModule: React.FC = () => {
  return (
    <View className="flex-1 justify-between py-1 overflow-hidden">
      <View className="flex-row items-baseline justify-between">
        <Text className="text-2xl font-bold text-[#5C4000] dark:text-[#FDE68A] font-inter" numberOfLines={1}>
          7h 30min
        </Text>
        <Text className="text-xs text-gray-500 font-inter" numberOfLines={1}>
          Meta: 8h
        </Text>
      </View>

      <View className="my-2">
        <ProgressBar progress={0.93} color="#00995D" height={7} />
      </View>

      <View className="flex-row items-center justify-between bg-[#FFF0C7] dark:bg-[#241F10] px-3 py-1.5 rounded-xl border border-[#FDE68A]/50">
        <Text className="text-[11px] font-bold text-[#5C4000] dark:text-[#FDE68A] font-inter" numberOfLines={1}>
          Qualidade Boa (88%)
        </Text>
        <View className="flex-row items-center gap-1">
          <AppIcon name="sparkles" size={11} color="#5C4000" />
          <Text className="text-[10px] font-bold text-[#5C4000] dark:text-[#FDE68A] font-inter">RESTFUL</Text>
        </View>
      </View>
    </View>
  );
};
