import React, { useEffect, useCallback, useMemo, memo } from 'react';
import { View, Text, Pressable } from 'react-native';
import Animated, { FadeIn, useAnimatedStyle, useSharedValue, withSequence, withSpring } from 'react-native-reanimated';
import { safeHaptics } from '@/src/utils/haptics';
import { useTranslation } from 'react-i18next';

export interface WaterTrackerProps {
  glasses: number;
  total: number;
  onUpdate: (glasses: number) => void;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const Drop = memo(({
  filled,
  index,
  onPress,
}: {
  filled: boolean;
  index: number;
  onPress: () => void;
}) => {
  const scale = useSharedValue(1);

  useEffect(() => {
    if (filled) {
      scale.value = withSequence(
        withSpring(1.2, { damping: 10 }),
        withSpring(1, { damping: 10 })
      );
    }
  }, [filled, scale]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <AnimatedPressable
      entering={FadeIn.delay(Math.min(index * 40, 400))}
      onPress={() => {
        safeHaptics.impact();
        onPress();
      }}
      className={`rounded-xl p-2 items-center justify-center active:opacity-75 ${
        filled
          ? 'bg-blue-100 dark:bg-blue-900/30'
          : 'bg-gray-100 dark:bg-gray-800'
      }`}
      style={animatedStyle}
    >
      <Text className={`text-2xl ${!filled ? 'opacity-30' : ''}`}>💧</Text>
    </AnimatedPressable>
  );
});

Drop.displayName = 'Drop';

export const WaterTrackerComponent: React.FC<WaterTrackerProps> = ({
  glasses,
  total,
  onUpdate,
}) => {
  const { t } = useTranslation();
  
  // Use either the total from props, or min 15 to match design grid
  const dropsCount = Math.max(total, 15);
  const drops = useMemo(() => Array.from({ length: dropsCount }, (_, i) => i), [dropsCount]);

  const handlePress = useCallback((index: number) => {
    if (index < glasses) {
      onUpdate(index);
    } else {
      onUpdate(index + 1);
    }
  }, [glasses, onUpdate]);

  return (
    <View className="w-full">
      <View className="flex-row items-center mb-4">
        <Text className="text-xl mr-2">💧</Text>
        <Text className="text-base font-medium text-gray-700 dark:text-gray-300 font-inter">
          {t('waterTracker.progress', { current: glasses, total, defaultValue: `${glasses} de ${total} copos` })}
        </Text>
      </View>
      <View className="flex-row flex-wrap gap-2">
        {drops.map((dropIndex) => (
          <Drop
            key={`drop-${dropIndex}`}
            index={dropIndex}
            filled={dropIndex < glasses}
            onPress={() => handlePress(dropIndex)}
          />
        ))}
      </View>
    </View>
  );
};

export const WaterTracker = memo(WaterTrackerComponent);
export default WaterTracker;
