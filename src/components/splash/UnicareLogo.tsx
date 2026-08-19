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

/** Logo estático completo (sem animação) — útil pra header, splash nativa etc */
export default function UnicareLogo({
  width = 240,
  height = 140,
  color = '#FFFFFF',
}: {
  width?: number;
  height?: number;
  color?: string;
}) {
  return (
    <Svg width={width} height={height} viewBox={LOGO_VIEWBOX}>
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
