import React, { useState } from 'react';
import { View, Text, Pressable, Switch, TextInput, Modal, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Medication } from '@/src/data/mockData';

interface AddMedicationSheetProps {
  visible: boolean;
  onClose: () => void;
  onSave: (med: Partial<Medication>) => void;
}

const daysOfWeek = ['MO', 'TU', 'WE', 'TH', 'FR', 'SA', 'SU'];
const mealTimings = ['before', 'during', 'after'];

export default function AddMedicationSheet({
  visible,
  onClose,
  onSave,
}: AddMedicationSheetProps) {
  const { t } = useTranslation();
  const [name, setName] = useState('');
  const [dosage, setDosage] = useState('');
  const [selectedMeal, setSelectedMeal] = useState('');
  const [selectedDays, setSelectedDays] = useState<string[]>([]);
  const [reminderEnabled, setReminderEnabled] = useState(false);
  const [reminderTime, setReminderTime] = useState('');

  const toggleDay = (day: string) => {
    setSelectedDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const handleSave = () => {
    onSave({
      name,
      dosage,
      mealTiming: selectedMeal as any || undefined,
      daysOfWeek: selectedDays,
      reminderEnabled,
      reminderTime: reminderEnabled ? reminderTime : undefined,
    });
    onClose();
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View className="flex-1 justify-end bg-black/50">
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          className="bg-white dark:bg-cardDark rounded-t-3xl max-h-[90%]"
        >
          <ScrollView className="p-6">
            <View className="flex-row justify-between items-center mb-6">
              <Text className="text-xl font-bold text-primaryDark dark:text-white">
                {t('medications.addTitle', 'Nova Medicação')}
              </Text>
              <Pressable onPress={onClose} className="p-2">
                <Text className="text-gray-500">✕</Text>
              </Pressable>
            </View>

            <View className="mb-4">
              <Text className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                {t('medications.nameLabel', 'Nome')}
              </Text>
              <TextInput
                value={name}
                onChangeText={setName}
                className="bg-gray-100 dark:bg-gray-800 rounded-2xl px-4 py-3 text-primaryDark dark:text-white"
                placeholder={t('medications.namePlaceholder', 'Ex: Paracetamol')}
                placeholderTextColor="#9ca3af"
              />
            </View>

            <View className="mb-4">
              <Text className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                {t('medications.dosageLabel', 'Dosagem')}
              </Text>
              <TextInput
                value={dosage}
                onChangeText={setDosage}
                className="bg-gray-100 dark:bg-gray-800 rounded-2xl px-4 py-3 text-primaryDark dark:text-white"
                placeholder={t('medications.dosagePlaceholder', 'Ex: 500mg')}
                placeholderTextColor="#9ca3af"
              />
            </View>

            <View className="mb-4">
              <Text className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                {t('medications.mealTimingLabel', 'Horário da Refeição')}
              </Text>
              <View className="flex-row gap-2">
                {mealTimings.map((meal) => (
                  <Pressable
                    key={meal}
                    onPress={() => setSelectedMeal(meal)}
                    className={`px-4 py-2 rounded-full border ${
                      selectedMeal === meal
                        ? 'bg-primary border-primary'
                        : 'bg-transparent border-gray-300 dark:border-gray-700'
                    }`}
                  >
                    <Text
                      className={`${
                        selectedMeal === meal ? 'text-white' : 'text-gray-700 dark:text-gray-300'
                      }`}
                    >
                      {t(`medications.mealTiming.${meal}`, meal)}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>

            <View className="mb-4">
              <Text className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                {t('medications.daysLabel', 'Dias da Semana')}
              </Text>
              <View className="flex-row flex-wrap gap-2">
                {daysOfWeek.map((day) => {
                  const isSelected = selectedDays.includes(day);
                  return (
                    <Pressable
                      key={day}
                      onPress={() => toggleDay(day)}
                      className={`w-10 h-10 rounded-full items-center justify-center border ${
                        isSelected
                          ? 'bg-primary border-primary'
                          : 'bg-transparent border-gray-300 dark:border-gray-700'
                      }`}
                    >
                      <Text
                        className={`text-xs font-bold ${
                          isSelected ? 'text-white' : 'text-gray-700 dark:text-gray-300'
                        }`}
                      >
                        {t(`medications.days.${day}`, day.substring(0, 2))}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>

            <View className="mb-6 bg-gray-50 dark:bg-gray-800/50 p-4 rounded-2xl">
              <View className="flex-row justify-between items-center mb-3">
                <Text className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                  {t('medications.enableReminder', 'Ativar Lembrete')}
                </Text>
                <Switch
                  value={reminderEnabled}
                  onValueChange={setReminderEnabled}
                  trackColor={{ false: '#d1d5db', true: '#00995D' }}
                  thumbColor={'#ffffff'}
                />
              </View>
              {reminderEnabled && (
                <View>
                  <Text className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                    {t('medications.reminderTimeLabel', 'Horário')}
                  </Text>
                  <TextInput
                    value={reminderTime}
                    onChangeText={setReminderTime}
                    className="bg-white dark:bg-gray-700 rounded-xl px-4 py-3 text-primaryDark dark:text-white border border-gray-200 dark:border-gray-600"
                    placeholder="08:00"
                    placeholderTextColor="#9ca3af"
                    keyboardType="numbers-and-punctuation"
                  />
                </View>
              )}
            </View>

            <View className="flex-row gap-4 pb-10">
              <Pressable
                onPress={onClose}
                className="flex-1 border-2 border-gray-300 dark:border-gray-700 py-4 rounded-2xl items-center"
              >
                <Text className="font-bold text-gray-700 dark:text-gray-300">
                  {t('common.cancel', 'Cancelar')}
                </Text>
              </Pressable>
              <Pressable
                onPress={handleSave}
                className="flex-1 bg-primary py-4 rounded-2xl items-center"
              >
                <Text className="font-bold text-white">
                  {t('common.save', 'Salvar')}
                </Text>
              </Pressable>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </View>
    </Modal>
  );
}
