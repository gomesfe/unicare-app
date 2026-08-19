import React from 'react';
import { View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  withSpring,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

export interface StepIndicatorProps {
  totalSteps: number;
  currentStep: number;
  className?: string;
}

const StepIndicator: React.FC<StepIndicatorProps> = ({
  totalSteps,
  currentStep,
  className = '',
}) => {
  const steps = Array.from({ length: totalSteps }, (_, i) => i + 1);

  return (
    <View className={`flex-row items-center justify-center w-full ${className}`} accessibilityRole="progressbar" accessibilityValue={{ min: 1, max: totalSteps, now: currentStep }}>
      {steps.map((step, index) => {
        const isCompleted = step < currentStep;
        const isCurrent = step === currentStep;
        const isFuture = step > currentStep;
        
        return (
          <React.Fragment key={`step-${step}`}>
            <StepDot isCompleted={isCompleted} isCurrent={isCurrent} isFuture={isFuture} />
            {index < totalSteps - 1 && (
              <StepLine isCompleted={step < currentStep} />
            )}
          </React.Fragment>
        );
      })}
    </View>
  );
};

const StepDot = ({ isCompleted, isCurrent, isFuture }: { isCompleted: boolean; isCurrent: boolean; isFuture: boolean }) => {
  const animatedStyle = useAnimatedStyle(() => {
    let scale = 1;
    if (isCurrent) {
      scale = withRepeat(
        withSequence(
          withTiming(1.2, { duration: 500 }),
          withTiming(1, { duration: 500 })
        ),
        -1,
        true
      );
    } else if (isCompleted) {
      scale = withSpring(1);
    }
    return {
      transform: [{ scale }],
    };
  });

  const getBgClass = () => {
    if (isCompleted || isCurrent) return 'bg-primary';
    return 'bg-gray-300 dark:bg-gray-600';
  };

  return (
    <Animated.View
      className={`w-4 h-4 rounded-full items-center justify-center ${getBgClass()}`}
      style={animatedStyle}
    >
      {isCompleted && (
        <View className="w-1.5 h-1.5 rounded-full bg-white" />
      )}
    </Animated.View>
  );
};

const StepLine = ({ isCompleted }: { isCompleted: boolean }) => {
  return (
    <View className={`h-1 flex-1 mx-1 rounded-full ${isCompleted ? 'bg-primary' : 'bg-gray-300 dark:bg-gray-600'}`} />
  );
};

export default StepIndicator;
