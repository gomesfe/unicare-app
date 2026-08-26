import React, { useEffect } from 'react';
import { Pressable, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { safeHaptics } from '@/src/utils/haptics';

export interface CheckboxProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  required?: boolean;
  disabled?: boolean;
  className?: string;
  accessibilityLabel?: string;
}

export const CheckboxComponent: React.FC<CheckboxProps> = ({
  label,
  checked,
  onChange,
  required = false,
  disabled = false,
  className = '',
  accessibilityLabel,
}) => {
  const checkScale = useSharedValue(checked ? 1 : 0);
  const containerScale = useSharedValue(1);

  useEffect(() => {
    checkScale.value = withSpring(checked ? 1 : 0, {
      damping: 12,
      stiffness: 300,
    });
  }, [checked, checkScale]);

  const checkAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: checkScale.value }],
    opacity: checkScale.value,
  }));

  const containerAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: containerScale.value }],
  }));

  const handlePressIn = React.useCallback(() => {
    if (disabled) return;
    containerScale.value = withSpring(0.98, { damping: 10, stiffness: 400 });
  }, [disabled, containerScale]);

  const handlePressOut = React.useCallback(() => {
    if (disabled) return;
    containerScale.value = withSpring(1, { damping: 10, stiffness: 400 });
  }, [disabled, containerScale]);

  const handlePress = React.useCallback(() => {
    if (disabled) return;
    safeHaptics.impact();
    onChange(!checked);
  }, [disabled, checked, onChange]);

  const containerClasses = checked
    ? 'border-primary bg-primary/10 dark:bg-primary/20'
    : 'border-gray-300 dark:border-gray-600 bg-white dark:bg-[#1A2B23] shadow-sm';

  return (
    <Animated.View style={containerAnimatedStyle} className={`w-full ${className}`}>
      <Pressable
        onPress={handlePress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={disabled}
        accessibilityRole="checkbox"
        accessibilityState={{ checked, disabled }}
        accessibilityLabel={accessibilityLabel || label}
        className={`flex-row items-center p-4.5 rounded-2xl border-2 ${containerClasses} ${disabled ? 'opacity-50' : 'opacity-100'}`}
      >
        <View className={`w-6 h-6 rounded-full border-2 ${checked ? 'border-primary bg-primary' : 'border-gray-400 dark:border-gray-400 bg-gray-50 dark:bg-gray-800'} mr-3.5 items-center justify-center`}>
          <Animated.View
            style={checkAnimatedStyle}
            className="w-2.5 h-2.5 rounded-full bg-white"
          />
        </View>
        <View className="flex-1 flex-row flex-wrap items-center">
          <Text className="text-base text-gray-900 dark:text-gray-100 font-medium font-inter">
            {label}
          </Text>
          {required ? (
            <Text className="text-xs text-red-500 ml-1 font-medium font-inter">(obrigatório)</Text>
          ) : (
            <Text className="text-xs text-gray-500 dark:text-gray-400 ml-1 font-normal font-inter">(opcional)</Text>
          )}
        </View>
      </Pressable>
    </Animated.View>
  );
};

export const Checkbox = React.memo(CheckboxComponent);
export default Checkbox;
