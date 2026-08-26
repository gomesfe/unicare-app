import React, { useEffect, useMemo, memo } from 'react';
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

const PADDING = { top: 20, right: 20, bottom: 30, left: 30 };
const Y_AXIS_TICKS = [0, 2.5, 5, 7.5, 10];
const MAX_VALUE = 10;
const MIN_VALUE = 0;

export const LineChart: React.FC<LineChartProps> = memo(({
  data,
  width = Dimensions.get('window').width - 48,
  height = 200,
  color = '#00995D',
  showDots = true,
  showArea = true,
}) => {
  const hasData = !!data && data.length > 0;
  const chartWidth = width - PADDING.left - PADDING.right;
  const chartHeight = height - PADDING.top - PADDING.bottom;

  // Memoize geometry and SVG paths
  const chartGeometry = useMemo((): {
    points: { x: number; y: number; date: string }[];
    pathString: string;
    areaPathString: string;
    gridLines: { tick: number; y: number }[];
  } => {
    if (!hasData) {
      return { points: [], pathString: '', areaPathString: '', gridLines: [] };
    }

    const dataLen = data.length;
    const divisor = Math.max(dataLen - 1, 1);

    const getX = (index: number) => PADDING.left + index * (chartWidth / divisor);
    const getY = (value: number) =>
      PADDING.top + chartHeight - ((value - MIN_VALUE) / (MAX_VALUE - MIN_VALUE)) * chartHeight;

    let pathString = '';

    const points = data.map((point, index) => {
      const x = getX(index);
      const y = getY(resolveValue(point));
      return { x, y, date: point.date };
    });

    points.forEach((pt, index) => {
      if (index === 0) {
        pathString += `M ${pt.x} ${pt.y}`;
      } else {
        const prev = points[index - 1];
        const controlX = (prev.x + pt.x) / 2;
        pathString += ` Q ${controlX} ${prev.y}, ${controlX} ${(prev.y + pt.y) / 2} T ${pt.x} ${pt.y}`;
      }
    });

    let areaPathString = '';
    if (showArea && points.length > 0) {
      const lastX = points[points.length - 1].x;
      const firstX = points[0].x;
      const bottomY = PADDING.top + chartHeight;
      areaPathString = `${pathString} L ${lastX} ${bottomY} L ${firstX} ${bottomY} Z`;
    }

    const gridLines = Y_AXIS_TICKS.map((tick) => ({
      tick,
      y: getY(tick),
    }));

    return {
      points,
      pathString,
      areaPathString,
      gridLines,
    };
  }, [data, chartWidth, chartHeight, showArea, hasData]);

  // Animation on UI thread
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = 0;
    progress.value = withTiming(1, {
      duration: 1000,
      easing: Easing.out(Easing.cubic),
    });
  }, [data, progress]);

  const animatedClipProps = useAnimatedProps(() => {
    return {
      width: width * progress.value,
    };
  });

  if (!hasData) return null;

  return (
    <View style={{ width, height }}>
      <Svg width={width} height={height}>
        <Defs>
          <LinearGradient id="gradient" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0%" stopColor={color} stopOpacity="0.3" />
            <Stop offset="1" stopColor={color} stopOpacity="0" />
          </LinearGradient>
          <ClipPath id="clip">
            <AnimatedRect x="0" y="0" height={height} animatedProps={animatedClipProps} />
          </ClipPath>
        </Defs>

        {/* Grid lines */}
        {chartGeometry.gridLines.map(({ tick, y }) => (
          <React.Fragment key={`grid-${tick}`}>
            <Line
              x1={PADDING.left}
              y1={y}
              x2={width - PADDING.right}
              y2={y}
              stroke="#E5E7EB"
              strokeWidth={1}
              strokeDasharray="4 4"
            />
            <SvgText
              x={PADDING.left - 5}
              y={y + 4}
              fontSize={10}
              fill="#9CA3AF"
              textAnchor="end"
            >
              {tick}
            </SvgText>
          </React.Fragment>
        ))}

        {/* X-axis labels */}
        {chartGeometry.points.map((point, index) => {
          if (
            chartGeometry.points.length > 7 &&
            index % Math.ceil(chartGeometry.points.length / 5) !== 0 &&
            index !== chartGeometry.points.length - 1
          ) {
            return null;
          }

          return (
            <SvgText
              key={`x-label-${index}`}
              x={point.x}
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
          {showArea && chartGeometry.areaPathString !== '' && (
            <Path
              d={chartGeometry.areaPathString}
              fill="url(#gradient)"
            />
          )}

          <Path
            d={chartGeometry.pathString}
            fill="none"
            stroke={color}
            strokeWidth={3}
            strokeLinejoin="round"
            strokeLinecap="round"
          />

          {showDots &&
            chartGeometry.points.map((point, index) => (
              <Circle
                key={`dot-${index}`}
                cx={point.x}
                cy={point.y}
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
});

LineChart.displayName = 'LineChart';
export default LineChart;
