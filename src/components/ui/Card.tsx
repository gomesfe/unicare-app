import React from "react";
import { View, ViewProps } from "react-native";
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
 * Card moderno e ultra-leve com suporte a modo claro e escuro limpo.
 * Otimizado para renderizações instantâneas sem bloquear a thread JS/UI.
 */
export function CardComponent({
  delay = 0,
  className = "",
  elevated = true,
  tint = "white",
  style,
  children,
  ...rest
}: CardProps) {
  const radius = useAppStore((s) => s.cornerRadius ?? 18);
  const tintClass = TINT_STYLES[tint] || TINT_STYLES.white;

  return (
    <View
      style={[{ borderRadius: radius }, style]}
      className={`${tintClass} p-4 ${
        elevated ? "shadow-sm shadow-black/5" : ""
      } ${className}`}
      {...rest}
    >
      {children}
    </View>
  );
}

export const Card = React.memo(CardComponent);
export default Card;
