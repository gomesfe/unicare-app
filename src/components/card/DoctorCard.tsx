import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Doctor } from '@/src/data/mockData';

interface DoctorCardProps {
  doctor: Doctor;
  onSchedule: (doctor: Doctor) => void;
}

export default function DoctorCard({ doctor, onSchedule }: DoctorCardProps) {
  return (
    <View className="bg-white dark:bg-cardDark p-4 rounded-3xl shadow-sm border border-black/5 dark:border-ink-700 mb-4 flex-row items-center justify-between">
      <View className="flex-1">
        <Text className="text-lg font-bold text-ink-900 dark:text-white">{doctor.name}</Text>
        <Text className="text-sm text-gray-500 dark:text-gray-400">{doctor.specialty} • ⭐ {doctor.rating}</Text>
        <Text className="text-xs text-brand-600 dark:text-brand-300 mt-1">{doctor.nextAvailable}</Text>
      </View>
      <TouchableOpacity 
        className="bg-brand-500 px-4 py-2 rounded-full"
        onPress={() => onSchedule(doctor)}
      >
        <Text className="text-white font-bold text-sm">Agendar</Text>
      </TouchableOpacity>
    </View>
  );
}
