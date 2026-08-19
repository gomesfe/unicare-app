import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { AppIcon } from '../ui/AppIcon';

export const RecentExamsModule: React.FC = () => {
  const router = useRouter();

  return (
    <View className="flex-1 justify-between py-1 overflow-hidden">
      {/* Último Exame Banner (Matching reference screenshot) */}
      <View className="bg-[#F4FBF7] dark:bg-[#1A2B23] p-3 rounded-2xl border border-[#00995D]/20">
        <View className="flex-row items-center gap-1.5 mb-0.5">
          <AppIcon name="document" size={13} color="#00995D" />
          <Text className="text-[11px] font-bold text-[#00995D] uppercase tracking-wider font-inter">
            Último exame
          </Text>
        </View>
        <Text className="text-sm font-bold text-[#0F1512] dark:text-white font-inter" numberOfLines={1}>
          Hemograma completo
        </Text>
        <Text className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 font-inter" numberOfLines={1}>
          Resultados dentro da faixa normal
        </Text>
      </View>

      {/* CTA Button */}
      <Pressable
        onPress={() => router.push('/exams/scanner')}
        className="mt-2 bg-[#00995D] active:bg-[#005C40] py-2 px-3 rounded-2xl items-center flex-row justify-center gap-1.5 shadow-sm"
      >
        <AppIcon name="camera" size={14} color="#FFFFFF" />
        <Text className="text-xs font-bold text-white font-inter" numberOfLines={1}>
          Escanear Novo Exame
        </Text>
      </Pressable>
    </View>
  );
};
