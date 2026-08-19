import React, { useEffect } from "react";
import { ViewProps } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from "react-native-reanimated";
import { useAppStore } from "@/src/theme/useAppStore";

export type CardTint = "white" | "green" | "peach" | "blue" | "pink" | "purple" | "orange";

export interface CardProps extends ViewProps {
  delay?: number;
  className?: string;
  elevated?: boolean;
  tint?: CardTint;
}

const TINT_STYLES: Record<CardTint, string> = {
  white: "bg-white dark:bg-[#151D2A] border border-slate-200/80 dark:border-[#263345]",
  green: "bg-[#EAF8EE] dark:bg-[#0E2319] border border-[#D3F0DC] dark:border-[#193F2D]",
  peach: "bg-[#FEF7E8] dark:bg-[#261E14] border border-[#FDE8C5] dark:border-[#3E3020]",
  blue: "bg-[#E8F4FE] dark:bg-[#102030] border border-[#CCE5FD] dark:border-[#1D3854]",
  pink: "bg-[#FDECEF] dark:bg-[#281419] border border-[#FCD4DC] dark:border-[#44222B]",
  purple: "bg-[#F2ECFA] dark:bg-[#1E142B] border border-[#E2D5F5] dark:border-[#35234C]",
  orange: "bg-[#FFF0E8] dark:bg-[#281710] border border-[#FEDCCB] dark:border-[#44271B]",
};

/**
 * Card moderno com suporte a modo claro e escuro limpo, sem tons esverdeados no fundo geral.
 */
export function Card({
  delay = 0,
  className = "",
  elevated = true,
  tint = "white",
  style,
  children,
  ...rest
}: CardProps) {
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(12);
  const motionLevel = useAppStore((s) => s.profile.motion);
  const radius = useAppStore((s) => s.profile.cornerRadius);

  useEffect(() => {
    const d = motionLevel === "minimal" ? delay * 0.4 : delay;
    const duration = motionLevel === "full" ? 380 : 220;
    opacity.value = withDelay(d, withTiming(1, { duration }));
    translateY.value = withDelay(d, withTiming(0, { duration }));
  }, [delay, motionLevel]);

  const animStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  const tintClass = TINT_STYLES[tint] || TINT_STYLES.white;

  return (
    <Animated.View
      style={[animStyle, { borderRadius: radius || 24 }, style]}
      className={`${tintClass} p-4 ${
        elevated ? "shadow-sm shadow-black/5" : ""
      } ${className}`}
      {...rest}
    >
      {children}
    </Animated.View>
  );
}

export default Card;
