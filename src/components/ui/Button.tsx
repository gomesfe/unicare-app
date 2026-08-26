import React from "react";
import { TouchableOpacity, ActivityIndicator, View } from "react-native";
import { safeHaptics } from "@/src/utils/haptics";
import { Type } from "./Type";
import { useAppStore } from "@/src/theme/useAppStore";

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
  primary: "bg-[#00995D]",
  secondary: "bg-white dark:bg-cardDark border border-slate-200 dark:border-slate-800 shadow-sm",
  outline: "bg-transparent border border-[#00995D]",
  ghost: "bg-transparent",
  danger: "bg-danger-500",
};

const VARIANT_TEXT: Record<string, string> = {
  primary: "text-white",
  secondary: "text-ink-900 dark:text-white",
  outline: "text-[#00995D] dark:text-[#B1D34B]",
  ghost: "text-[#00995D] dark:text-[#B1D34B]",
  danger: "text-white",
};

export function ButtonComponent({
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
  const touchTarget = useAppStore((s) => s.touchTarget ?? 48);
  const buttonText = label || title || (typeof children === "string" ? children : "");

  const handlePress = React.useCallback(() => {
    if (disabled || loading) return;
    safeHaptics.impact();
    if (onPress) {
      onPress();
    }
  }, [disabled, loading, onPress]);

  const minHeight = Math.round(touchTarget);

  return (
    <View className={fullWidth ? "w-full" : ""}>
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={handlePress}
        disabled={disabled || loading}
        style={[{ minHeight }, customStyle]}
        className={`${VARIANT_STYLE[variant] || VARIANT_STYLE.primary} ${
          disabled ? "opacity-40" : ""
        } rounded-2xl items-center justify-center flex-row px-6 ${className}`}
      >
        {loading ? (
          <ActivityIndicator color={variant === "secondary" || variant === "outline" ? "#00995D" : "#fff"} />
        ) : (
          <View className="flex-row items-center justify-center gap-2">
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
      </TouchableOpacity>
    </View>
  );
}

export const Button = React.memo(ButtonComponent);
export default Button;
