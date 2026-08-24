import React, { useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { safeHaptics } from '@/src/utils/haptics';
import { AppIcon } from '../ui/AppIcon';

export const MedicationWidgetModule: React.FC = () => {
  const router = useRouter();
  const [taken, setTaken] = useState(2);
  const total = 4;

  const toggleTake = () => {
    safeHaptics.notification(Haptics.NotificationFeedbackType.Success);
    setTaken((prev) => (prev < total ? prev + 1 : 0));
  };

  return (
    <View className="flex-1 justify-between">
      <View className="flex-row justify-between items-baseline">
        <Text className="text-3xl font-bold text-[#00995D] dark:text-[#B1D34B] font-inter">
          {taken}/{total}
        </Text>
        <Text className="text-xs font-semibold text-gray-500 font-inter">
          tomados
        </Text>
      </View>

      <Text className="text-xs text-gray-600 dark:text-gray-300 font-inter my-1">
        Próximo: Ômega 3 às 13:00
      </Text>

      <View className="flex-row gap-1 mt-1">
        <Pressable
          onPress={toggleTake}
          className="flex-1 bg-[#00995D]/15 active:bg-[#00995D]/25 py-1.5 px-2 rounded-xl items-center flex-row justify-center gap-1 border border-[#00995D]/30"
        >
          <AppIcon name="medications" size={14} color="#005C40" />
          <Text className="text-[11px] font-bold text-[#005C40] dark:text-[#B1D34B] font-inter">
            {taken === total ? 'Concluído' : 'Marcar Dose'}
          </Text>
        </Pressable>
      </View>
    </View>
  );
};
