import React from 'react';
import { View, Text } from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { AppIcon, IconName } from '../ui/AppIcon';

export interface BadgeCardProps {
  icon: string;
  title: string;
  date?: string;
  unlocked: boolean;
  index?: number;
}

const BadgeCard: React.FC<BadgeCardProps> = ({
  icon,
  title,
  date,
  unlocked,
  index = 0,
}) => {
  return (
    <Animated.View
      entering={FadeInUp.delay(index * 100).duration(400)}
      className={`w-28 items-center p-4 rounded-3xl mr-3 ${
        unlocked 
          ? 'bg-white dark:bg-[#1A2B23] shadow-sm border border-black/5' 
          : 'bg-gray-100 dark:bg-gray-800 opacity-60'
      }`}
    >
      <View 
        className={`w-14 h-14 rounded-full items-center justify-center mb-2 ${
          unlocked 
            ? 'bg-[#00995D]/10' 
            : 'bg-gray-200 dark:bg-gray-700'
        }`}
      >
        {unlocked ? (
          <AppIcon name={(icon as IconName) || 'star'} size={24} color="#00995D" />
        ) : (
          <AppIcon name="lock" size={20} color="#6B7280" />
        )}
      </View>
      
      <Text 
        className="text-xs font-semibold text-center text-gray-700 dark:text-gray-300 mt-1 font-inter"
        numberOfLines={2}
      >
        {title}
      </Text>
      
      {unlocked && date && (
        <Text className="text-[10px] text-gray-400 mt-1 font-inter">
          {date}
        </Text>
      )}
    </Animated.View>
  );
};

export default BadgeCard;
