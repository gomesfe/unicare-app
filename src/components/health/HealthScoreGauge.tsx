import React, { useEffect } from 'react';
import { View, Text } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import Animated, { useSharedValue, useAnimatedProps, withTiming, Easing, withDelay } from 'react-native-reanimated';
import { useTranslation } from 'react-i18next';

export interface SystemSegment {
  id: string;
  name: string;
  score: number;
  maxScore: number;
  color: string;
  icon: string;
}

export interface HealthScoreGaugeProps {
  score: number;
  maxScore: number;
  points: number;
  segments: SystemSegment[];
  size?: number;
}

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

const SegmentArc: React.FC<{
  segment: SystemSegment;
  radius: number;
  cx: number;
  cy: number;
  startAngle: number;
  angleLength: number;
  delay: number;
}> = React.memo(({ segment, radius, cx, cy, startAngle, angleLength, delay }) => {
  const circumference = 2 * Math.PI * radius;
  const arcLength = (angleLength / (2 * Math.PI)) * circumference;
  
  const animatedValue = useSharedValue(0);

  useEffect(() => {
    animatedValue.value = withDelay(delay, withTiming(1, {
      duration: 1000,
      easing: Easing.out(Easing.cubic),
    }));
  }, [delay, animatedValue]);

  const animatedProps = useAnimatedProps(() => {
    const strokeDashoffset = circumference - (arcLength * animatedValue.value);
    return {
      strokeDashoffset,
    };
  });

  return (
    <AnimatedCircle
      cx={cx}
      cy={cy}
      r={radius}
      stroke={segment.color}
      strokeWidth={18}
      fill="none"
      strokeLinecap="round"
      strokeDasharray={`${circumference} ${circumference}`}
      animatedProps={animatedProps}
      originX={cx}
      originY={cy}
      rotation={(startAngle * 180) / Math.PI - 90}
    />
  );
});

SegmentArc.displayName = 'SegmentArc';

export const HealthScoreGauge: React.FC<HealthScoreGaugeProps> = React.memo(({
  score,
  points,
  segments,
  size = 280,
}) => {
  const { t } = useTranslation();
  const radius = size / 2 - 20;
  const cx = size / 2;
  const cy = size / 2;

  const gapAngle = 0.1;

  const segmentData = React.useMemo(() => {
    const totalScore = segments.reduce((sum, seg) => sum + seg.score, 0);
    let currentAngle = 0;
    return segments.map((seg, index) => {
      const proportion = seg.score / (totalScore || 1);
      const availableAngle = 2 * Math.PI - (segments.length * gapAngle);
      const angleLength = proportion * availableAngle;
      
      const startAngle = currentAngle;
      currentAngle += angleLength + gapAngle;
      
      const iconAngle = startAngle + angleLength / 2 - Math.PI / 2;
      const iconX = cx + (radius) * Math.cos(iconAngle);
      const iconY = cy + (radius) * Math.sin(iconAngle);

      return {
        ...seg,
        startAngle,
        angleLength,
        iconX,
        iconY,
        index,
      };
    });
  }, [segments, cx, cy, radius]);

  return (
    <View style={{ width: size, height: size }} className="items-center justify-center">
      <Svg width={size} height={size}>
        <Circle
          cx={cx}
          cy={cy}
          r={radius}
          stroke="rgba(156, 163, 175, 0.15)"
          strokeWidth={18}
          fill="none"
        />
        {segmentData.map((seg) => (
          <SegmentArc
            key={seg.id}
            segment={seg}
            radius={radius}
            cx={cx}
            cy={cy}
            startAngle={seg.startAngle}
            angleLength={seg.angleLength}
            delay={seg.index * 200}
          />
        ))}
      </Svg>

      <View className="absolute items-center justify-center pointer-events-none">
        <Text className="text-5xl font-bold text-[#005C40] dark:text-[#FFFFFF] font-inter">
          {score.toFixed(1)}
        </Text>
        <Text className="text-sm font-semibold text-[#0F1512] dark:text-[#E5E7EB] mt-1 font-inter">
          {t('healthScore.yourScore', 'seu score de saúde')}
        </Text>
        <Text className="text-xs font-bold text-[#00995D] dark:text-[#B1D34B] mt-1 font-inter">
          {points} pts
        </Text>
      </View>

      {segmentData.map((seg) => (
        <View
          key={`icon-${seg.id}`}
          className="absolute w-9 h-9 rounded-full bg-white dark:bg-[#16241D] shadow-sm items-center justify-center border border-black/5 dark:border-white/10"
          style={{
            left: seg.iconX - 18,
            top: seg.iconY - 18,
            elevation: 2,
          }}
        >
          <Text className="text-base">{seg.icon}</Text>
        </View>
      ))}
    </View>
  );
});

HealthScoreGauge.displayName = 'HealthScoreGauge';
export default HealthScoreGauge;
