import React from "react";
import { Text, TextProps } from "react-native";
import { TYPE_SCALE_BASE } from "@/src/theme/ageProfiles";
import { useEffectiveFontScale } from "@/src/theme/useAppStore";

export type Variant = keyof typeof TYPE_SCALE_BASE;

export interface TypeProps extends TextProps {
  variant?: Variant;
  weight?: "regular" | "medium" | "semibold" | "bold";
  color?: string;
  className?: string;
}

const WEIGHT_FONT: Record<string, string> = {
  regular: "font-body",
  medium: "font-body-medium",
  semibold: "font-body-semibold",
  bold: "font-display",
};

/**
 * Componente único de texto: TODA tipografia do app passa por aqui.
 * fontScale vem do preset de idade OU override manual (Configurações),
 * então qualquer ajuste de acessibilidade propaga instantaneamente.
 */
export function TypeComponent({
  variant = "body",
  weight = "regular",
  color = "text-ink-900 dark:text-white",
  className = "",
  style,
  children,
  ...rest
}: TypeProps) {
  const scale = useEffectiveFontScale();
  const baseSize = TYPE_SCALE_BASE[variant] || 15;
  const size = Math.round(baseSize * (scale || 1.0));
  const lineHeight = Math.round(size * 1.4);

  return (
    <Text
      className={`${WEIGHT_FONT[weight] || WEIGHT_FONT.regular} ${color} ${className}`}
      style={[{ fontSize: size, lineHeight }, style]}
      {...rest}
    >
      {children}
    </Text>
  );
}

export const Type = React.memo(TypeComponent);
export default Type;
