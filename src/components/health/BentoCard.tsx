import React from 'react';
import { View, Text, Pressable } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

export type CardColor = 'white' | 'yellow' | 'pink' | 'blue' | 'purple' | 'cream';
export type CardSize = '1x1' | '2x1' | '2x2';

export interface BentoCardProps {
  title: string;
  icon: string;
  color: CardColor;
  size: CardSize;
  children: React.ReactNode;
  onPress?: () => void;
  className?: string;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const BentoCard: React.FC<BentoCardProps> = ({
  title,
  icon,
  color,
  size,
  children,
  onPress,
  className = '',
}) => {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    if (onPress) scale.value = withSpring(0.97, { damping: 10 });
  };

  const handlePressOut = () => {
    if (onPress) scale.value = withSpring(1, { damping: 10 });
  };

  let colorClasses = '';
  let titleColorClasses = '';
  switch (color) {
    case 'yellow':
      colorClasses = 'bg-[#FEF08A] dark:bg-[#241F10] border border-[#FDE047]/30 dark:border-[#5C4000]';
      titleColorClasses = 'text-[#5C4000] dark:text-[#FDE68A]';
      break;
    case 'pink':
      colorClasses = 'bg-[#FBCFE8] dark:bg-[#2A1620] border border-[#F472B6]/30 dark:border-[#831843]';
      titleColorClasses = 'text-[#831843] dark:text-[#FBCFE8]';
      break;
    case 'blue':
      colorClasses = 'bg-[#BAE6FD] dark:bg-[#0C2A3A] border border-[#38BDF8]/30 dark:border-[#0369A1]';
      titleColorClasses = 'text-[#0369A1] dark:text-[#BAE6FD]';
      break;
    case 'purple':
      colorClasses = 'bg-[#E9D5FF] dark:bg-[#251532] border border-[#C084FC]/30 dark:border-[#6B21A8]';
      titleColorClasses = 'text-[#6B21A8] dark:text-[#E9D5FF]';
      break;
    case 'cream':
      colorClasses = 'bg-[#FFF0C7] dark:bg-[#241F10] border border-[#FDE68A]/40 dark:border-[#5C4000]';
      titleColorClasses = 'text-[#5C4000] dark:text-[#FDE68A]';
      break;
    case 'white':
    default:
      colorClasses = 'bg-[#F4FBF7] dark:bg-[#16241D] border border-[#E5E7EB] dark:border-[#273830]';
      titleColorClasses = 'text-[#005C40] dark:text-white';
      break;
  }

  let sizeStyle = {};
  switch (size) {
    case '1x1':
      sizeStyle = { flexBasis: '48%' };
      break;
    case '2x1':
      sizeStyle = { width: '100%' };
      break;
    case '2x2':
      sizeStyle = { width: '100%', minHeight: 200 };
      break;
  }

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={!onPress}
      style={[sizeStyle, animatedStyle]}
      className={`rounded-3xl p-4.5 shadow-sm ${colorClasses} ${className}`}
    >
      <View className="flex-row items-center mb-2">
        <Text className="text-2xl mr-2">{icon}</Text>
        <Text className={`text-sm font-bold flex-1 font-inter ${titleColorClasses}`} numberOfLines={1}>
          {title}
        </Text>
      </View>
      <View className="flex-1">
        {children}
      </View>
    </AnimatedPressable>
  );
};

export default BentoCard;
