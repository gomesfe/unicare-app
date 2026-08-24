import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { useTranslation } from 'react-i18next';
import { safeHaptics } from '@/src/utils/haptics';

interface SymptomChipsProps {
  selectedSymptoms: string[];
  onToggleSymptom: (symptom: string) => void;
}

const symptoms = [
  'headache',
  'fatigue',
  'insomnia',
  'nausea',
  'musclePain',
  'anxiety',
  'dizziness',
  'shortnessOfBreath',
  'other',
];

export default function SymptomChips({
  selectedSymptoms,
  onToggleSymptom,
}: SymptomChipsProps) {
  const { t } = useTranslation();

  const handleToggle = (symptom: string) => {
    safeHaptics.selection();
    onToggleSymptom(symptom);
  };

  return (
    <View className="mb-6">
      <Text className="font-semibold text-base mb-3 text-primaryDark dark:text-white">
        {t('checkin.symptomsQuestion', 'Are you experiencing any symptoms?')}
      </Text>
      <View className="flex-row flex-wrap gap-2">
        {symptoms.map((symptom) => {
          const isSelected = selectedSymptoms.includes(symptom);
          return (
            <Pressable
              key={symptom}
              onPress={() => handleToggle(symptom)}
              className={`px-4 py-2 rounded-full border ${
                isSelected
                  ? 'bg-primary border-primary'
                  : 'bg-transparent border-gray-300 dark:border-gray-700'
              }`}
            >
              <Text
                className={`text-sm font-medium ${
                  isSelected ? 'text-white' : 'text-gray-700 dark:text-gray-300'
                }`}
              >
                {t(`checkin.symptomsList.${symptom}`, symptom)}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
