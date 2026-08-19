import React from 'react';
import { Pressable, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';

export interface PillChipProps {
  label: string;
  selected?: boolean;
  onPress?: () => void;
  color?: 'green' | 'yellow' | 'pink' | 'blue' | 'purple' | 'default';
  size?: 'sm' | 'md';
  disabled?: boolean;
  className?: string;
  accessibilityLabel?: string;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const PillChip: React.FC<PillChipProps> = ({
  label,
  selected = false,
  onPress,
  color = 'default',
  size = 'md',
  disabled = false,
  className = '',
  accessibilityLabel,
}) => {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    if (disabled) return;
    scale.value = withSpring(0.95, { damping: 10, stiffness: 400 });
  };

  const handlePressOut = () => {
    if (disabled) return;
    scale.value = withSpring(1, { damping: 10, stiffness: 400 });
  };

  const handlePress = () => {
    if (disabled) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (onPress) onPress();
  };

  const sizeClasses = {
    sm: 'py-1.5 px-3',
    md: 'py-2 px-4',
  };

  const textSizeClasses = {
    sm: 'text-xs',
    md: 'text-sm',
  };

  const getUnselectedClasses = () => 'bg-gray-100 dark:bg-gray-800 border border-transparent';
  const getUnselectedTextClasses = () => 'text-gray-700 dark:text-gray-300';

  const getSelectedClasses = () => {
    switch (color) {
      case 'green':
        return 'bg-primary/10 border-primary border';
      case 'yellow':
        return 'bg-yellow-pastel border-transparent border';
      case 'pink':
        return 'bg-pink-pastel border-transparent border';
      case 'blue':
        return 'bg-blue-pastel border-transparent border';
      case 'purple':
        return 'bg-purple-pastel border-transparent border';
      case 'default':
      default:
        return 'bg-primary border-primary border';
    }
  };

  const getSelectedTextClasses = () => {
    switch (color) {
      case 'green':
        return 'text-primary-dark font-semibold';
      case 'yellow':
      case 'pink':
      case 'blue':
      case 'purple':
        return 'text-gray-900 font-semibold';
      case 'default':
      default:
        return 'text-white font-semibold';
    }
  };

  const containerClasses = selected ? getSelectedClasses() : getUnselectedClasses();
  const textClasses = selected ? getSelectedTextClasses() : getUnselectedTextClasses();
  const disabledClasses = disabled ? 'opacity-50' : 'opacity-100';

  return (
    <AnimatedPressable
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityState={{ selected, disabled }}
      accessibilityLabel={accessibilityLabel || label}
      className={`rounded-full flex-row items-center justify-center ${sizeClasses[size]} ${containerClasses} ${disabledClasses} ${className}`}
      style={animatedStyle}
    >
      {selected && color === 'green' && (
        <View className="mr-1.5 w-3 h-3 rounded-full bg-primary" />
      )}
      <Text className={`${textSizeClasses[size]} ${textClasses} font-inter`}>
        {label}
      </Text>
    </AnimatedPressable>
  );
};

export default PillChip;
