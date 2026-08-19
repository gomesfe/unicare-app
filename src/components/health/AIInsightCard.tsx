import React from 'react';
import { View, Text, Pressable } from 'react-native';
import Animated, { FadeInLeft } from 'react-native-reanimated';
import { useTranslation } from 'react-i18next';
import { AppIcon } from '../ui/AppIcon';

export interface AIInsightCardProps {
  message: string;
  actionLabel: string;
  onAction: () => void;
}

const AIInsightCard: React.FC<AIInsightCardProps> = ({
  message,
  actionLabel,
  onAction,
}) => {
  const { t } = useTranslation();

  return (
    <Animated.View 
      entering={FadeInLeft.duration(600)}
      className="rounded-3xl bg-[#FFF0C7] dark:bg-[#241F10] p-4.5 border border-[#FDE68A]/60 dark:border-[#5C4000]/60 shadow-sm overflow-hidden"
    >
      <View className="flex-row items-center gap-1.5 mb-1">
        <AppIcon name="sparkles" size={14} color="#5C4000" />
        <Text className="text-xs font-bold text-[#5C4000] dark:text-[#FDE68A] uppercase tracking-wider font-inter">
          {t('ai.insightTitle', 'Dica da IA')}
        </Text>
      </View>

      <Text className="text-sm font-bold text-[#0F1512] dark:text-white leading-relaxed font-inter" numberOfLines={3}>
        {message}
      </Text>

      <Pressable 
        onPress={onAction}
        className="rounded-2xl bg-[#00995D] active:bg-[#005C40] px-4 py-2 mt-3 self-start shadow-sm"
      >
        <Text className="text-white font-bold text-xs font-inter">
          {actionLabel}
        </Text>
      </Pressable>
    </Animated.View>
  );
};

export default AIInsightCard;
