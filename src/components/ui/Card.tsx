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

/**
 * Preenchimento sólido em tom pastel, sem borda — a superfície flutua sobre
 * o fundo da tela por cor + sombra, nunca por linha de contorno.
 */
const TINT_STYLES: Record<CardTint, string> = {
  white: "bg-white dark:bg-cardDark",
  green: "bg-emerald-100 dark:bg-cardDark",
  peach: "bg-orange-100 dark:bg-cardDark",
  blue: "bg-sky-100 dark:bg-cardDark",
  pink: "bg-pink-100 dark:bg-cardDark",
  purple: "bg-purple-100 dark:bg-cardDark",
  orange: "bg-amber-100 dark:bg-cardDark",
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
        elevated ? "shadow-md shadow-black/5" : "shadow-sm shadow-black/[0.03]"
      } ${className}`}
      {...rest}
    >
      {children}
    </View>
  );
}

export const Card = React.memo(CardComponent);
export default Card;
