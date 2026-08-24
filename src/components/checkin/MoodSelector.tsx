import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { useTranslation } from 'react-i18next';
import { safeHaptics } from '@/src/utils/haptics';

interface MoodSelectorProps {
  selectedMood: string;
  onSelectMood: (mood: string) => void;
}

const moods = [
  { key: 'great', emoji: '😄' },
  { key: 'good', emoji: '😊' },
  { key: 'neutral', emoji: '😐' },
  { key: 'bad', emoji: '😔' },
  { key: 'terrible', emoji: '😢' },
];

export default function MoodSelector({ selectedMood, onSelectMood }: MoodSelectorProps) {
  const { t } = useTranslation();

  const handlePress = (mood: string) => {
    safeHaptics.selection();
    onSelectMood(mood);
  };

  return (
    <View className="mb-6">
      <Text className="font-semibold text-base mb-3 text-primaryDark dark:text-white">
        {t('checkin.moodQuestion', 'How are you feeling today?')}
      </Text>
      <View className="flex-row justify-between w-full">
        {moods.map(({ key, emoji }) => {
          const isSelected = selectedMood === key;
          return (
            <Pressable
              key={key}
              onPress={() => handlePress(key)}
              className={`w-14 h-18 items-center justify-center rounded-2xl ${
                isSelected
                  ? 'bg-primary/10 border-2 border-primary scale-110'
                  : 'bg-gray-100 dark:bg-gray-800 border-2 border-transparent'
              }`}
            >
              <Text className="text-3xl">{emoji}</Text>
              <Text
                className={`text-[10px] mt-1 ${
                  isSelected
                    ? 'font-bold text-primary'
                    : 'text-gray-500 dark:text-gray-400'
                }`}
              >
                {t(`checkin.moods.${key}`, key)}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
