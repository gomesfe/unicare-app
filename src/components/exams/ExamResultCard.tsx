import React from 'react';
import { View, Text } from 'react-native';
import { useTranslation } from 'react-i18next';
import { ExamIndicator } from '@/src/data/mockData';
import { AppIcon } from '../ui/AppIcon';

interface ExamResultCardProps {
  indicator: ExamIndicator;
}

export default function ExamResultCard({ indicator }: ExamResultCardProps) {
  const { t } = useTranslation();

  const getStatusBgColor = (status: 'normal' | 'attention' | 'altered') => {
     switch (status) {
      case 'normal':
        return 'bg-[#F4FBF7] dark:bg-[#16241D] border border-[#00995D]/30';
      case 'attention':
        return 'bg-[#FFF0C7] dark:bg-[#241F10] border border-[#FDE68A]/60';
      case 'altered':
        return 'bg-[#F47920]/20 dark:bg-[#F47920]/30 border border-[#F47920]';
      default:
        return 'bg-gray-100 dark:bg-gray-800';
    }
  };

  const getStatusTextColor = (status: 'normal' | 'attention' | 'altered') => {
    switch (status) {
      case 'normal':
        return 'text-[#005C40] dark:text-[#B1D34B]';
      case 'attention':
        return 'text-[#5C4000] dark:text-[#FDE68A]';
      case 'altered':
        return 'text-[#F47920]';
      default:
        return 'text-gray-800 dark:text-gray-300';
    }
  };

  return (
    <View className="rounded-3xl bg-white dark:bg-[#16241D] p-5 shadow-sm border border-[#E5E7EB] dark:border-[#273830] mb-4 overflow-hidden">
      <View className="flex-row justify-between items-center mb-2">
        <Text className="font-bold text-base text-[#005C40] dark:text-white font-inter flex-1 mr-2" numberOfLines={1}>
          {indicator.name}
        </Text>
        <View className={`px-3 py-1 rounded-full ${getStatusBgColor(indicator.status)}`}>
          <Text className={`text-xs font-bold font-inter ${getStatusTextColor(indicator.status)}`}>
            {t(`examResult.status.${indicator.status}`, indicator.status === 'normal' ? 'Normal' : indicator.status === 'attention' ? 'Atenção' : 'Fora da Faixa')}
          </Text>
        </View>
      </View>

      <Text className="text-2xl font-bold text-[#005C40] dark:text-white mt-1 font-inter">
        {indicator.value} <Text className="text-sm font-normal text-gray-500 font-inter">{indicator.unit}</Text>
      </Text>

      <Text className="text-xs text-gray-500 dark:text-gray-400 mt-1 font-inter">
        {t('examResult.referenceRange', { range: indicator.referenceRange, defaultValue: `Faixa de Referência: ${indicator.referenceRange}` })}
      </Text>

      <View className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full w-full my-3 relative">
        <View
          className="w-4 h-4 rounded-full bg-[#00995D] absolute -top-1 shadow-sm border border-white"
          style={{ left: `${indicator.percentagePosition ?? 50}%`, marginLeft: -8 }}
        />
      </View>

      {indicator.aiSummary && (
        <View className="bg-[#F4FBF7] dark:bg-[#1A2B23] rounded-2xl p-3 mt-2 flex-row items-start border border-[#00995D]/20 gap-2">
          <AppIcon name="sparkles" size={14} color="#005C40" />
          <Text className="flex-1 text-xs leading-relaxed text-gray-700 dark:text-gray-300 font-inter font-medium">
            {indicator.aiSummary}
          </Text>
        </View>
      )}
    </View>
  );
}
