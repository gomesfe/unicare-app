import React from 'react';
import { View, Text, Pressable, Switch } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Medication } from '@/src/data/mockData';
import * as Haptics from 'expo-haptics';
import { safeHaptics } from '@/src/utils/haptics';

interface MedicationCardProps {
  medication: Medication;
  onToggleTaken?: () => void;
  onToggleReminder?: () => void;
}

const daysOfWeek = ['MO', 'TU', 'WE', 'TH', 'FR', 'SA', 'SU'];

export default function MedicationCard({
  medication,
  onToggleTaken,
  onToggleReminder,
}: MedicationCardProps) {
  const { t } = useTranslation();

  const handleToggleTaken = () => {
    safeHaptics.impact(Haptics.ImpactFeedbackStyle.Medium);
    onToggleTaken?.();
  };

  return (
    <View className="rounded-3xl bg-white dark:bg-cardDark p-5 shadow-sm border border-black/5 mb-3">
      <View className="flex-row justify-between items-start mb-3">
        <View className="flex-row items-center flex-1">
          <View className="w-10 h-10 rounded-full bg-primary/10 items-center justify-center mr-3">
            <Text className="text-xl">💊</Text>
          </View>
          <View className="flex-1">
            <Text className="font-bold text-lg text-primaryDark dark:text-white">
              {medication.name}
            </Text>
          </View>
        </View>
        <View className="bg-primary/10 px-3 py-1 rounded-full ml-2">
          <Text className="text-primary font-bold text-xs">{medication.dosage}</Text>
        </View>
      </View>

      <View className="flex-row gap-2 mb-3">
        {medication.mealTiming && (
          <View className="bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded-full">
            <Text className="text-xs text-gray-600 dark:text-gray-300">
              {t(`medications.mealTiming.${medication.mealTiming}`, medication.mealTiming)}
            </Text>
          </View>
        )}
        {medication.reminderTime && (
          <View className="bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded-full flex-row items-center">
            <Text className="text-xs mr-1">⏰</Text>
            <Text className="text-xs text-gray-600 dark:text-gray-300">
              {medication.reminderTime}
            </Text>
          </View>
        )}
      </View>

      <View className="flex-row gap-1 mb-4">
        {daysOfWeek.map((day) => {
          const isActive = medication.daysOfWeek?.includes(day);
          return (
            <View
              key={day}
              className={`w-7 h-7 rounded-full items-center justify-center ${
                isActive ? 'bg-primary' : 'bg-gray-100 dark:bg-gray-800'
              }`}
            >
              <Text
                className={`text-[10px] font-bold ${
                  isActive ? 'text-white' : 'text-gray-400 dark:text-gray-500'
                }`}
              >
                {t(`medications.days.${day}`, day.substring(0, 1))}
              </Text>
            </View>
          );
        })}
      </View>

      <View className="flex-row justify-between items-center pt-3 border-t border-gray-100 dark:border-gray-800">
        <View className="flex-row items-center">
          <Switch
            value={medication.reminderEnabled}
            onValueChange={onToggleReminder}
            trackColor={{ false: '#d1d5db', true: '#00995D' }}
            thumbColor={'#ffffff'}
          />
          <Text className="text-sm text-gray-600 dark:text-gray-300 ml-2">
            {t('medications.reminderLabel', 'Lembrete')}
          </Text>
        </View>
        <Pressable
          onPress={handleToggleTaken}
          className={`px-4 py-2 rounded-2xl flex-row items-center ${
            medication.takenToday
              ? 'bg-green-100 dark:bg-green-900/30'
              : 'bg-primary'
          }`}
        >
          <Text
            className={`font-bold text-sm mr-2 ${
              medication.takenToday ? 'text-green-700 dark:text-green-300' : 'text-white'
            }`}
          >
            {medication.takenToday
              ? t('medications.taken', 'Tomado')
              : t('medications.markTaken', 'Tomar')}
          </Text>
          {medication.takenToday && <Text>✅</Text>}
        </Pressable>
      </View>
    </View>
  );
}
