import React from "react";
import { Pressable, ActivityIndicator, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import * as Haptics from "expo-haptics";
import { Type } from "./Type";
import { useAppStore } from "@/src/theme/useAppStore";
import { MOTION_TOKENS } from "@/src/theme/ageProfiles";

export interface ButtonProps {
  label?: string;
  title?: string;
  children?: React.ReactNode;
  onPress?: () => void;
  variant?: "primary" | "secondary" | "ghost" | "danger" | "outline";
  loading?: boolean;
  disabled?: boolean;
  icon?: React.ReactNode;
  fullWidth?: boolean;
  className?: string;
  style?: any;
}

const VARIANT_STYLE: Record<string, string> = {
  primary: "bg-brand-500",
  secondary: "bg-white dark:bg-cardDark border border-ink-100 dark:border-ink-700",
  outline: "bg-transparent border border-brand-500",
  ghost: "bg-transparent",
  danger: "bg-danger-500",
};

const VARIANT_TEXT: Record<string, string> = {
  primary: "text-white",
  secondary: "text-ink-900 dark:text-white",
  outline: "text-brand-600 dark:text-brand-300",
  ghost: "text-brand-600 dark:text-brand-300",
  danger: "text-white",
};

export function Button({
  label,
  title,
  children,
  onPress,
  variant = "primary",
  loading,
  disabled,
  icon,
  fullWidth = true,
  className = "",
  style: customStyle,
}: ButtonProps) {
  const scale = useSharedValue(1);
  const profile = useAppStore((s) => s.profile);
  const motion = MOTION_TOKENS[profile.motion];

  const buttonText = label || title || (typeof children === "string" ? children : "");

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.96, motion);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, motion);
    if (!disabled && !loading) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  };

  return (
    <Animated.View style={animStyle} className={fullWidth ? "w-full" : ""}>
      <Pressable
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={disabled || loading}
        style={[{ minHeight: profile.touchTarget }, customStyle]}
        className={`${VARIANT_STYLE[variant] || VARIANT_STYLE.primary} ${
          disabled ? "opacity-40" : ""
        } rounded-2xl items-center justify-center flex-row px-6 ${className}`}
      >
        {loading ? (
          <ActivityIndicator color={variant === "secondary" || variant === "outline" ? "#1FA97C" : "#fff"} />
        ) : (
          <View className="flex-row items-center gap-2">
            {icon}
            {buttonText ? (
              <Type weight="semibold" className={VARIANT_TEXT[variant] || VARIANT_TEXT.primary}>
                {buttonText}
              </Type>
            ) : (
              children
            )}
          </View>
        )}
      </Pressable>
    </Animated.View>
  );
}

export default Button;
