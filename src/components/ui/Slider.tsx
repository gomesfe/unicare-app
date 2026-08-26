import React, { useState } from 'react';
import { View, Text, LayoutChangeEvent } from 'react-native';
import { Gesture, GestureDetector, GestureHandlerRootView } from 'react-native-gesture-handler';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  runOnJS,
  withTiming,
  withSpring,
} from 'react-native-reanimated';

export interface SliderProps {
  value: number;
  onValueChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  label?: string;
  showValue?: boolean;
  className?: string;
  accessibilityLabel?: string;
}

export const SliderComponent: React.FC<SliderProps> = ({
  value,
  onValueChange,
  min = 0,
  max = 100,
  step = 1,
  label,
  showValue = false,
  className = '',
  accessibilityLabel,
}) => {
  const [sliderWidth, setSliderWidth] = useState(0);
  const translateX = useSharedValue(0);
  const isDragging = useSharedValue(false);
  const THUMB_SIZE = 28;

  React.useEffect(() => {
    if (sliderWidth > 0) {
      const percentage = (value - min) / (max - min);
      translateX.value = percentage * (sliderWidth - THUMB_SIZE);
    }
  }, [value, sliderWidth, min, max, translateX]);

  const handleLayout = React.useCallback((event: LayoutChangeEvent) => {
    setSliderWidth(event.nativeEvent.layout.width);
  }, []);

  const updateValue = React.useCallback((newTranslateX: number) => {
    const percentage = newTranslateX / (sliderWidth - THUMB_SIZE);
    let newValue = min + percentage * (max - min);
    
    if (step > 0) {
      newValue = Math.round(newValue / step) * step;
    }
    
    newValue = Math.max(min, Math.min(max, newValue));
    onValueChange(newValue);
  }, [sliderWidth, min, max, step, onValueChange]);

  const panGesture = Gesture.Pan()
    .onBegin(() => {
      isDragging.value = true;
    })
    .onUpdate((event) => {
      const maxTranslateX = sliderWidth - THUMB_SIZE;
      const newTranslateX = Math.max(0, Math.min(maxTranslateX, event.x - THUMB_SIZE / 2));
      translateX.value = newTranslateX;
      runOnJS(updateValue)(newTranslateX);
    })
    .onEnd(() => {
      isDragging.value = false;
      const percentage = (value - min) / (max - min);
      translateX.value = withSpring(percentage * (sliderWidth - THUMB_SIZE), { damping: 20, stiffness: 300 });
    });

  const thumbAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { translateX: translateX.value },
        { scale: isDragging.value ? 1.1 : 1 }
      ],
    };
  });

  const fillAnimatedStyle = useAnimatedStyle(() => {
    return {
      width: translateX.value + THUMB_SIZE / 2,
    };
  });

  return (
    <View className={`w-full ${className}`}>
      <View className="w-full">
        {(label || showValue) && (
          <View className="flex-row justify-between items-end mb-4">
            {label && <Text className="text-sm font-medium text-gray-700 dark:text-gray-300 font-inter">{label}</Text>}
            {showValue && <Text className="text-lg font-bold text-primary font-inter">{Math.round(value)}</Text>}
          </View>
        )}
        
        <View 
          className="h-10 justify-center w-full" 
          onLayout={handleLayout}
          accessibilityRole="adjustable"
          accessibilityValue={{ min, max, now: value }}
          accessibilityLabel={accessibilityLabel || label || 'Slider'}
        >
          <View className="h-2 w-full bg-gray-200 dark:bg-gray-700 rounded-full" />
          
          <Animated.View 
            className="absolute h-2 bg-primary rounded-full left-0" 
            style={fillAnimatedStyle} 
          />
          
          <GestureDetector gesture={panGesture}>
            <Animated.View 
              className="absolute w-7 h-7 bg-white rounded-full shadow-md border-2 border-primary left-0 items-center justify-center"
              style={thumbAnimatedStyle}
              hitSlop={{ top: 15, bottom: 15, left: 15, right: 15 }}
            />
          </GestureDetector>
        </View>
      </View>
    </View>
  );
};

export const Slider = React.memo(SliderComponent);
export default Slider;
