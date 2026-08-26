import React, { useEffect } from 'react';
import { View, Text, Pressable } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
  cancelAnimation,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { safeHaptics } from '@/src/utils/haptics';
import { ModuleSize } from '@/src/types/dashboard';
import { AppIcon, IconName } from '@/src/components/ui/AppIcon';

interface AppleWidgetContainerProps {
  id: string;
  title: string;
  icon: string;
  size: ModuleSize;
  isEditMode: boolean;
  onResize: () => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onRemove: () => void;
  children: React.ReactNode;
}

export const AppleWidgetContainerComponent: React.FC<AppleWidgetContainerProps> = ({
  id,
  title,
  icon,
  size,
  isEditMode,
  onResize,
  onMoveUp,
  onMoveDown,
  onRemove,
  children,
}) => {
  const rotation = useSharedValue(0);

  useEffect(() => {
    if (isEditMode) {
      // Gentle iOS jiggle animation
      const offset = (id.charCodeAt(0) % 2 === 0 ? 1 : -1) * 1.2;
      rotation.value = withRepeat(
        withSequence(
          withTiming(offset, { duration: 130 }),
          withTiming(-offset, { duration: 130 })
        ),
        -1,
        true
      );
    } else {
      cancelAnimation(rotation);
      rotation.value = withTiming(0, { duration: 150 });
    }

    return () => cancelAnimation(rotation);
  }, [isEditMode, id, rotation]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }));

  // Width & Size classes
  // 1x1: half width (approx 48% on 2-col flex layout)
  // 2x1 & 2x2: full width
  const isSmall = size === '1x1';
  const isLarge = size === '2x2';

  const containerWidthClass = isSmall ? 'w-[48%]' : 'w-full';
  const containerHeightClass = isSmall ? 'min-h-[160px]' : isLarge ? 'min-h-[320px]' : 'min-h-[140px]';

  return (
    <Animated.View
      style={animatedStyle}
      className={`${containerWidthClass} ${containerHeightClass} mb-4 relative rounded-3xl bg-[#F4FBF7] dark:bg-[#16241D] p-4 border border-[#E5E7EB] dark:border-[#273830] shadow-sm overflow-hidden`}
    >
      {/* Edit Mode Controls Overlay */}
      {isEditMode && (
        <View className="absolute -top-3 -right-2 z-30 flex-row items-center gap-1.5 bg-[#005C40] px-2.5 py-1 rounded-full border border-white/20 shadow-md">
          {/* Resize Button */}
          <Pressable
            onPress={() => {
              safeHaptics.impact();
              onResize();
            }}
            className="px-1.5 py-0.5 bg-white/20 rounded-md"
          >
            <Text className="text-[10px] font-bold text-white font-inter">
              {size === '1x1' ? '1x1 ↗' : size === '2x1' ? '2x1 ↗' : '2x2 ↘'}
            </Text>
          </Pressable>

          {/* Move Up */}
          <Pressable
            onPress={() => {
              safeHaptics.impact();
              onMoveUp();
            }}
            className="p-1 bg-white/20 rounded-md"
          >
            <Text className="text-[10px] text-white">⬆️</Text>
          </Pressable>

          {/* Move Down */}
          <Pressable
            onPress={() => {
              safeHaptics.impact();
              onMoveDown();
            }}
            className="p-1 bg-white/20 rounded-md"
          >
            <Text className="text-[10px] text-white">⬇️</Text>
          </Pressable>

          {/* Remove Widget */}
          <Pressable
            onPress={() => {
              safeHaptics.notification(Haptics.NotificationFeedbackType.Warning);
              onRemove();
            }}
            className="p-1 bg-red-500 rounded-full ml-1"
          >
            <Text className="text-[10px] text-white font-bold">✕</Text>
          </Pressable>
        </View>
      )}

      {/* Widget Header */}
      <View className="flex-row items-center justify-between mb-3 pb-2 border-b border-[#00995D]/10 dark:border-white/10">
        <View className="flex-row items-center flex-1 mr-2">
          <View className="w-7 h-7 rounded-full bg-[#00995D]/10 dark:bg-[#00995D]/20 items-center justify-center mr-2 border border-[#00995D]/20">
            <AppIcon name={(icon as IconName) || 'heart'} size={14} color="#005C40" />
          </View>
          <Text
            className="text-xs font-bold uppercase tracking-wider text-[#005C40] dark:text-[#B1D34B] font-inter"
            numberOfLines={1}
          >
            {title}
          </Text>
        </View>
      </View>

      {/* Widget Content Body */}
      <View className="flex-1 justify-center">{children}</View>
    </Animated.View>
  );
};

export const AppleWidgetContainer = React.memo(AppleWidgetContainerComponent);
export default AppleWidgetContainer;
