/**
 * UnicareLogo.tsx
 *
 * Paths vetoriais reais extraídos de UnicareLogo4.ai (PDF-compatible),
 * via pdftocairo -svg. ViewBox original: 0 0 960 560.
 *
 * Cada letra do wordmark é seu próprio <Path>, assim como no .aep original
 * (camadas U, N, I, C, A, R, E) — o que permite animar cada uma
 * individualmente (stroke-draw, opacity, transform) em Reanimated.
 */
import React from 'react';
import { View } from 'react-native';
import Svg, { Path, G } from 'react-native-svg';
import { LOGO_PATHS, LOGO_VIEWBOX, BG_PATH } from './logoPaths';

export const BRAND_GREEN = '#01905C';

// Ordem de "escrita" do wordmark, igual às camadas do .aep com coordenadas centrais
export const WORDMARK_LETTERS: { id: string; paths: string[]; centerX: number; centerY: number }[] = [
  { id: 'U', paths: [LOGO_PATHS.U], centerX: 162, centerY: 290 },
  { id: 'N', paths: [LOGO_PATHS.N], centerX: 255, centerY: 290 },
  { id: 'I', paths: [LOGO_PATHS.I_stem, LOGO_PATHS.I_dot], centerX: 324, centerY: 275 },
  { id: 'C', paths: [LOGO_PATHS.C], centerX: 385, centerY: 290 },
  { id: 'A', paths: [LOGO_PATHS.A_outer, LOGO_PATHS.A_hole], centerX: 466, centerY: 290 },
  { id: 'R', paths: [LOGO_PATHS.R], centerX: 546, centerY: 290 },
  { id: 'E', paths: [LOGO_PATHS.E_outer, LOGO_PATHS.E_hole], centerX: 618, centerY: 290 },
];

export const ICON_PATH = LOGO_PATHS.ICON;
export const ICON_CENTER = { x: 765, y: 280 };
export { LOGO_VIEWBOX, BG_PATH, LOGO_PATHS };

/** Logo estático completo (sem animação) — útil pra header, splash nativa, welcome etc */
export default function UnicareLogo({
  width = 200,
  height,
  color = '#00995D',
  withBackground = false,
  backgroundColor = BRAND_GREEN,
}: {
  width?: number;
  height?: number;
  color?: string;
  withBackground?: boolean;
  backgroundColor?: string;
}) {
  const viewBox = withBackground ? LOGO_VIEWBOX : '119 222 722 112';
  const calculatedHeight = height ?? (withBackground ? width * (560 / 960) : width * (112 / 722));

  return (
    <Svg width={width} height={calculatedHeight} viewBox={viewBox}>
      {withBackground && <Path d={BG_PATH} fill={backgroundColor} />}
      <G>
        {WORDMARK_LETTERS.flatMap((letter) =>
          letter.paths.map((d, i) => (
            <Path key={`${letter.id}-${i}`} d={d} fill={color} />
          ))
        )}
        <Path d={ICON_PATH} fill={color} />
      </G>
    </Svg>
  );
}

/** Ícone/Símbolo do Logo (a seta/cruz vazada da Unicare) */
export function UnicareSymbol({
  size = 48,
  color = '#00995D',
  backgroundColor = BRAND_GREEN,
  withContainer = false,
}: {
  size?: number;
  color?: string;
  backgroundColor?: string;
  withContainer?: boolean;
}) {
  const content = (
    <Svg width={size} height={size * (97 / 150)} viewBox="691 231 150 97">
      <Path d={ICON_PATH} fill={color} />
    </Svg>
  );

  if (!withContainer) return content;

  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.35,
        backgroundColor,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: backgroundColor,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.25,
        shadowRadius: 8,
        elevation: 4,
      }}
    >
      <Svg width={size * 0.65} height={size * 0.65 * (97 / 150)} viewBox="691 231 150 97">
        <Path d={ICON_PATH} fill="#FFFFFF" />
      </Svg>
    </View>
  );
}
