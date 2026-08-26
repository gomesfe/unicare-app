import React, { memo, useEffect } from 'react';
import { View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import Animated, { useAnimatedProps, useSharedValue, withTiming, Easing } from 'react-native-reanimated';

export interface ProgressRingProps {
  /** 0 a 1 */
  progress: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
  trackColor?: string;
  /** conteúdo central (ex: ícone ou número) */
  children?: React.ReactNode;
  animate?: boolean;
}

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

/**
 * Anel de progresso circular reutilizável — base para health score compacto,
 * metas do dia (água, passos, sono) e qualquer indicador circular do app.
 */
export const ProgressRingComponent: React.FC<ProgressRingProps> = ({
  progress,
  size = 56,
  strokeWidth = 5,
  color = '#00995D',
  trackColor = 'rgba(148, 163, 184, 0.25)',
  children,
  animate = true,
}) => {
  const radius = size / 2 - strokeWidth / 2;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(1, progress));

  const animatedProgress = useSharedValue(animate ? 0 : clamped);

  useEffect(() => {
    animatedProgress.value = animate
      ? withTiming(clamped, { duration: 800, easing: Easing.out(Easing.cubic) })
      : clamped;
  }, [clamped, animate, animatedProgress]);

  const animatedProps = useAnimatedProps(() => ({
    strokeDashoffset: circumference * (1 - animatedProgress.value),
  }));

  return (
    <View style={{ width: size, height: size }} className="items-center justify-center">
      <Svg width={size} height={size} style={{ position: 'absolute', transform: [{ rotate: '-90deg' }] }}>
        <Circle cx={size / 2} cy={size / 2} r={radius} stroke={trackColor} strokeWidth={strokeWidth} fill="none" />
        <AnimatedCircle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth={strokeWidth}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={`${circumference} ${circumference}`}
          animatedProps={animatedProps}
        />
      </Svg>
      {children}
    </View>
  );
};

export const ProgressRing = memo(ProgressRingComponent);
export default ProgressRing;
