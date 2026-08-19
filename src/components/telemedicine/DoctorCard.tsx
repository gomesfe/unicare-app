import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Doctor } from '@/src/data/mockData';

interface DoctorCardProps {
  doctor: Doctor;
  onSchedule?: () => void;
}

export default function DoctorCard({ doctor, onSchedule }: DoctorCardProps) {
  const { t } = useTranslation();

  return (
    <View className="rounded-3xl bg-white dark:bg-cardDark p-5 shadow-sm border border-black/5 mb-4">
      <View className="flex-row items-center mb-4">
        <View className="w-14 h-14 rounded-full bg-[#00995D]/10 items-center justify-center mr-4">
          <Text className="text-3xl">👨‍⚕️</Text>
        </View>
        <View className="flex-1">
          <Text className="font-bold text-lg text-[#005C40] dark:text-white">{doctor.name}</Text>
          <Text className="text-sm text-gray-500">{doctor.specialty}</Text>
          <Text className="text-xs text-gray-400 mt-0.5">CRM: {doctor.crm}</Text>
        </View>
      </View>
      
      <View className="flex-row items-center justify-between mb-4">
        <Text className="text-amber-500 font-semibold text-xs">
          ★ {doctor.rating} ({doctor.reviewsCount} {t('doctor.reviews', 'avaliações')})
        </Text>
        <Text className="text-xs text-[#00995D] font-medium">
          🕒 {doctor.nextAvailable}
        </Text>
      </View>

      <Pressable onPress={onSchedule} className="bg-[#00995D] rounded-2xl py-3 items-center justify-center">
        <Text className="text-white font-bold">{t('card.scheduleButton', 'Agendar Consulta')}</Text>
      </Pressable>
    </View>
  );
}
