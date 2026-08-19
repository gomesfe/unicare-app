import React, { useEffect } from 'react';
import { View, Dimensions } from 'react-native';
import Svg, { Path, Circle, Line, Text as SvgText, Defs, LinearGradient, Stop, ClipPath, Rect, G } from 'react-native-svg';
import Animated, { useSharedValue, useAnimatedProps, withTiming, Easing } from 'react-native-reanimated';

export interface DataPoint {
  date: string;
  value?: number;
  score?: number;
}

const resolveValue = (point: DataPoint): number => point.value ?? point.score ?? 0;

export interface LineChartProps {
  data: DataPoint[];
  width?: number;
  height?: number;
  color?: string;
  showDots?: boolean;
  showArea?: boolean;
}

const AnimatedRect = Animated.createAnimatedComponent(Rect);

const LineChart: React.FC<LineChartProps> = ({
  data,
  width = Dimensions.get('window').width - 48,
  height = 200,
  color = '#00995D',
  showDots = true,
  showArea = true,
}) => {
  if (!data || data.length === 0) return null;

  const padding = { top: 20, right: 20, bottom: 30, left: 30 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  // Scales
  const maxValue = 10; // Fixed max score for health
  const minValue = 0;
  
  const getX = (index: number) => padding.left + (index * (chartWidth / Math.max(data.length - 1, 1)));
  const getY = (value: number) => padding.top + chartHeight - ((value - minValue) / (maxValue - minValue)) * chartHeight;

  // Build SVG path string
  let pathString = '';
  let areaPathString = '';

  data.forEach((point, index) => {
    const x = getX(index);
    const y = getY(resolveValue(point));
    
    if (index === 0) {
      pathString += `M ${x} ${y}`;
    } else {
      // Quadratic bezier curve for smoothing
      const prevX = getX(index - 1);
      const prevY = getY(resolveValue(data[index - 1]));
      const controlX = (prevX + x) / 2;
      pathString += ` Q ${controlX} ${prevY}, ${controlX} ${(prevY + y) / 2} T ${x} ${y}`;
    }
  });

  if (showArea && data.length > 0) {
    areaPathString = `${pathString} L ${getX(data.length - 1)} ${padding.top + chartHeight} L ${getX(0)} ${padding.top + chartHeight} Z`;
  }

  // Animation
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withTiming(1, {
      duration: 1500,
      easing: Easing.out(Easing.cubic),
    });
  }, [progress]);

  const animatedClipProps = useAnimatedProps(() => {
    return {
      width: width * progress.value,
    };
  });

  const yAxisTicks = [0, 2.5, 5, 7.5, 10];

  return (
    <View style={{ width, height }}>
      <Svg width={width} height={height}>
        <Defs>
          <LinearGradient id="gradient" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={color} stopOpacity="0.3" />
            <Stop offset="1" stopColor={color} stopOpacity="0" />
          </LinearGradient>
          <ClipPath id="clip">
            <AnimatedRect x="0" y="0" height={height} animatedProps={animatedClipProps} />
          </ClipPath>
        </Defs>

        {/* Grid lines */}
        {yAxisTicks.map((tick) => {
          const y = getY(tick);
          return (
            <React.Fragment key={`grid-${tick}`}>
              <Line
                x1={padding.left}
                y1={y}
                x2={width - padding.right}
                y2={y}
                stroke="#E5E7EB"
                strokeWidth={1}
                strokeDasharray="4 4"
              />
              <SvgText
                x={padding.left - 5}
                y={y + 4}
                fontSize={10}
                fill="#9CA3AF"
                textAnchor="end"
              >
                {tick}
              </SvgText>
            </React.Fragment>
          );
        })}

        {/* X-axis labels */}
        {data.map((point, index) => {
          const x = getX(index);
          // Show every Nth label to avoid crowding if many points
          if (data.length > 7 && index % Math.ceil(data.length / 5) !== 0 && index !== data.length - 1) return null;
          
          return (
            <SvgText
              key={`x-label-${index}`}
              x={x}
              y={height - 10}
              fontSize={10}
              fill="#9CA3AF"
              textAnchor="middle"
            >
              {point.date}
            </SvgText>
          );
        })}

        {/* Chart Line & Area clipped for animation */}
        <G clipPath="url(#clip)">
          {showArea && areaPathString !== '' && (
            <Path
              d={areaPathString}
              fill="url(#gradient)"
            />
          )}
          
          <Path
            d={pathString}
            fill="none"
            stroke={color}
            strokeWidth={3}
            strokeLinejoin="round"
            strokeLinecap="round"
          />

          {showDots && data.map((point, index) => (
            <Circle
              key={`dot-${index}`}
              cx={getX(index)}
              cy={getY(resolveValue(point))}
              r={4}
              fill="white"
              stroke={color}
              strokeWidth={2}
            />
          ))}
        </G>
      </Svg>
    </View>
  );
};

export default LineChart;
