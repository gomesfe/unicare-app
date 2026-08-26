import React, { useEffect } from 'react';
import { Pressable, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { safeHaptics } from '@/src/utils/haptics';

export interface AgeProfileCardProps {
  profile: 'young' | 'adult' | 'senior';
  title: string;
  ageRange?: string;
  description: string;
  selected: boolean;
  onSelect: () => void;
  className?: string;
  accessibilityLabel?: string;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export const AgeProfileCardComponent: React.FC<AgeProfileCardProps> = ({
  profile,
  title,
  ageRange,
  description,
  selected,
  onSelect,
  className = '',
  accessibilityLabel,
}) => {
  const scale = useSharedValue(1);
  const selectedProgress = useSharedValue(selected ? 1 : 0);

  useEffect(() => {
    selectedProgress.value = withTiming(selected ? 1 : 0, { duration: 250 });
  }, [selected, selectedProgress]);

  const handlePressIn = React.useCallback(() => {
    scale.value = withSpring(0.96, { damping: 10, stiffness: 400 });
  }, [scale]);

  const handlePressOut = React.useCallback(() => {
    scale.value = withSpring(1, { damping: 10, stiffness: 400 });
  }, [scale]);

  const handlePress = React.useCallback(() => {
    safeHaptics.impact();
    onSelect();
  }, [onSelect]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
    };
  });

  const getProfileIcon = () => {
    switch (profile) {
      case 'young': return '📱';
      case 'adult': return '⚙️';
      case 'senior': return '🔍';
    }
  };

  const getProfileFontSize = () => {
    switch (profile) {
      case 'young': return 'text-sm';
      case 'adult': return 'text-base';
      case 'senior': return 'text-lg font-medium';
    }
  };

  return (
    <AnimatedPressable
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      accessibilityRole="radio"
      accessibilityState={{ checked: selected }}
      accessibilityLabel={accessibilityLabel || `${title}. ${description}`}
      className={`rounded-3xl p-6 mb-4 border-2 ${selected ? 'border-primary bg-primary/10 dark:bg-primary/20 shadow-md' : 'border-gray-300 dark:border-gray-600 bg-white dark:bg-[#1A2B23] shadow-sm'} ${className}`}
      style={animatedStyle}
    >
      <View className="flex-row justify-between items-start mb-3">
        <View className="w-12 h-12 rounded-full bg-surface dark:bg-yellow-900/40 items-center justify-center mb-2 border border-black/5">
          <Text className="text-2xl">{getProfileIcon()}</Text>
        </View>
        <View className={`w-6 h-6 rounded-full border-2 ${selected ? 'border-primary bg-primary' : 'border-gray-400 bg-gray-100 dark:bg-gray-700'} items-center justify-center`}>
          {selected && <View className="w-2 h-2 bg-white rounded-full" />}
        </View>
      </View>
      
      <Text className="text-xl font-bold text-[#005C40] dark:text-white mb-1 font-inter">
        {title}
      </Text>
      {ageRange ? (
        <Text className="text-xs font-semibold text-primary mb-2 font-inter">
          {ageRange}
        </Text>
      ) : null}
      <Text className="text-sm text-gray-700 dark:text-gray-300 mb-4 font-inter leading-relaxed">
        {description}
      </Text>
      
      <View className="mt-2 p-3.5 bg-gray-100 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
        <Text className="text-xs text-gray-500 dark:text-gray-400 mb-1 font-medium uppercase tracking-wider font-inter">Exemplo de leitura</Text>
        <Text className={`${getProfileFontSize()} text-gray-900 dark:text-gray-100 font-inter`}>
          Ajustamos a interface para seu melhor conforto.
        </Text>
      </View>
    </AnimatedPressable>
  );
};

export const AgeProfileCard = React.memo(AgeProfileCardComponent);
export default AgeProfileCard;
