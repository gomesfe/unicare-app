import React, { useEffect } from 'react';
import { View, Text } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import Animated, { useSharedValue, useAnimatedProps, withTiming, Easing, withDelay } from 'react-native-reanimated';
import { useTranslation } from 'react-i18next';
import { AppIcon, IconName } from '../ui/AppIcon';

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
  strokeWidth: number;
  cx: number;
  cy: number;
  startAngle: number;
  angleLength: number;
  delay: number;
}> = React.memo(({ segment, radius, strokeWidth, cx, cy, startAngle, angleLength, delay }) => {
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
      strokeWidth={strokeWidth}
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
  const cx = size / 2;
  const cy = size / 2;

  // O ícone fica DENTRO da própria barra colorida (mesmo raio do traço),
  // sem badge/halo separado — como um símbolo impresso na faixa.
  const strokeWidth = Math.max(16, Math.round(size / 10));
  const iconSize = Math.round(strokeWidth * 0.8);
  const radius = size / 2 - strokeWidth / 2 - 6;

  const gapAngle = 0.12;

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
      const iconX = cx + radius * Math.cos(iconAngle);
      const iconY = cy + radius * Math.sin(iconAngle);

      return {
        ...seg,
        startAngle,
        angleLength,
        iconX,
        iconY,
        index,
      };
    });
  }, [segments, cx, cy, radius, gapAngle]);

  return (
    <View style={{ width: size, height: size }} className="items-center justify-center">
      <Svg width={size} height={size}>
        <Circle
          cx={cx}
          cy={cy}
          r={radius}
          stroke="rgba(156, 163, 175, 0.15)"
          strokeWidth={strokeWidth}
          fill="none"
        />
        {segmentData.map((seg) => (
          <SegmentArc
            key={seg.id}
            segment={seg}
            radius={radius}
            strokeWidth={strokeWidth}
            cx={cx}
            cy={cy}
            startAngle={seg.startAngle}
            angleLength={seg.angleLength}
            delay={seg.index * 200}
          />
        ))}
      </Svg>

      <View
        className="absolute items-center justify-center pointer-events-none"
        style={{ width: radius * 1.6 }}
      >
        <Text
          className="font-bold text-[#005C40] dark:text-[#FFFFFF] font-inter"
          style={{ fontSize: Math.round(size * 0.2), lineHeight: Math.round(size * 0.22) }}
        >
          {Number.isInteger(score) ? score : score.toFixed(1)}
        </Text>
        <Text
          className="font-semibold text-[#0F1512] dark:text-[#E5E7EB] font-inter text-center"
          style={{ fontSize: Math.max(11, Math.round(size * 0.05)), marginTop: 3 }}
        >
          {t('healthScore.yourScore', 'seu score de saúde')}
        </Text>
        <Text
          className="font-bold text-[#00995D] dark:text-[#B1D34B] font-inter"
          style={{ fontSize: Math.max(10, Math.round(size * 0.045)), marginTop: 3 }}
        >
          {points} pts
        </Text>
      </View>

      {segmentData.map((seg) => (
        <View
          key={`icon-${seg.id}`}
          className="absolute items-center justify-center pointer-events-none"
          style={{
            width: iconSize,
            height: iconSize,
            left: seg.iconX - iconSize / 2,
            top: seg.iconY - iconSize / 2,
          }}
        >
          <AppIcon name={seg.icon as IconName} size={Math.round(iconSize * 0.72)} color="#1F2937" />
        </View>
      ))}
    </View>
  );
});

HealthScoreGauge.displayName = 'HealthScoreGauge';
export default HealthScoreGauge;
