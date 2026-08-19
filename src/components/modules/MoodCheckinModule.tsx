import React, { useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { AppIcon, IconName } from '../ui/AppIcon';

export const MoodCheckinModule: React.FC = () => {
  const router = useRouter();
  const [selectedMood, setSelectedMood] = useState<string | null>(null);

  const handleSelect = (mood: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSelectedMood(mood);
  };

  const moodItems: { icon: IconName; label: string }[] = [
    { icon: 'smile-good', label: 'Ótimo' },
    { icon: 'smile-neutral', label: 'Normal' },
    { icon: 'smile-bad', label: 'Triste' },
    { icon: 'smile-angry', label: 'Estressado' },
  ];

  return (
    <View className="flex-1 justify-between">
      <Text className="text-xs text-[#831843] dark:text-[#FBCFE8] font-semibold text-center font-inter">
        {selectedMood ? `Registrado: ${selectedMood}` : 'Como se sente hoje?'}
      </Text>

      <View className="flex-row justify-around my-2">
        {moodItems.map((item) => (
          <Pressable
            key={item.label}
            onPress={() => handleSelect(item.label)}
            className={`p-2 rounded-2xl items-center justify-center ${
              selectedMood === item.label ? 'bg-[#831843]/20 border border-[#831843]/40' : 'bg-gray-100 dark:bg-gray-800'
            }`}
          >
            <AppIcon name={item.icon} size={22} color="#831843" />
          </Pressable>
        ))}
      </View>

      <Pressable
        onPress={() => router.push('/checkin')}
        className="bg-[#831843]/10 dark:bg-[#831843]/20 py-1.5 px-3 rounded-full border border-[#831843]/30 items-center"
      >
        <Text className="text-xs font-bold text-[#831843] dark:text-[#FBCFE8] font-inter">
          Fazer check-in completo
        </Text>
      </Pressable>
    </View>
  );
};
