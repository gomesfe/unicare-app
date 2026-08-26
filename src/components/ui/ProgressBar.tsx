import React, { useEffect, useState } from 'react';
import { View, Text, LayoutChangeEvent } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  Easing,
} from 'react-native-reanimated';

export interface ProgressBarProps {
  progress: number; // 0 to 1
  color?: string;
  height?: number;
  showLabel?: boolean;
  className?: string;
}

export const ProgressBarComponent: React.FC<ProgressBarProps> = ({
  progress,
  color = 'bg-accent',
  height = 8,
  showLabel = false,
  className = '',
}) => {
  const [width, setWidth] = useState(0);
  const animatedWidth = useSharedValue(0);

  useEffect(() => {
    const clampedProgress = Math.max(0, Math.min(1, progress));
    animatedWidth.value = withTiming(clampedProgress * width, {
      duration: 500,
      easing: Easing.out(Easing.cubic),
    });
  }, [progress, width, animatedWidth]);

  const animatedStyle = useAnimatedStyle(() => ({
    width: animatedWidth.value,
  }));

  const handleLayout = (event: LayoutChangeEvent) => {
    setWidth(event.nativeEvent.layout.width);
  };

  return (
    <View className={`w-full ${className}`}>
      {showLabel && (
        <View className="flex-row justify-end mb-1.5">
          <Text className="text-xs font-semibold text-gray-700 dark:text-gray-300 font-inter">
            {Math.round(progress * 100)}%
          </Text>
        </View>
      )}
      <View
        onLayout={handleLayout}
        className="w-full bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden"
        style={{ height }}
      >
        <Animated.View
          className="h-full rounded-full"
          style={[animatedStyle, { backgroundColor: color.startsWith('#') || color.startsWith('rgb') ? color : undefined }]}
        />
      </View>
    </View>
  );
};

export const ProgressBar = React.memo(ProgressBarComponent);
export default ProgressBar;
