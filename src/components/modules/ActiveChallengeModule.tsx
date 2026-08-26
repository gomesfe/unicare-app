import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { ProgressBar } from '../ui/ProgressBar';
import { AppIcon } from '../ui/AppIcon';

export const ActiveChallengeModule: React.FC = () => {
  const router = useRouter();

  return (
    <View className="flex-1 justify-between">
      <View className="flex-row items-center gap-1.5">
        <AppIcon name="water" size={14} color="#005C40" />
        <Text className="text-xs font-bold text-[#5C4000] dark:text-[#FDE68A] font-inter">
          Hidratação Diária
        </Text>
      </View>
      <Text className="text-xs text-gray-500 dark:text-gray-400 font-inter mt-0.5">
        4 de 7 dias concluídos
      </Text>

      <View className="my-2">
        <ProgressBar progress={0.57} color="#00995D" height={6} />
      </View>

      <Pressable
        onPress={() => router.push('/(tabs)/challenges')}
        className="bg-[#FFF0C7] dark:bg-[#241F10] py-1 px-2 rounded-xl border border-[#FDE68A]/40 items-center flex-row justify-center gap-1"
      >
        <AppIcon name="challenges" size={12} color="#5C4000" />
        <Text className="text-[11px] font-bold text-[#5C4000] dark:text-[#FDE68A] font-inter">
          +50 pts recompensa
        </Text>
      </Pressable>
    </View>
  );
};
