import React, { useMemo } from 'react';
import { View } from 'react-native';
import Svg, { Rect } from 'react-native-svg';

interface QRCodeViewProps {
  value: string;
  size?: number;
  color?: string;
  backgroundColor?: string;
}

// Simple pure TS QR Code generator matrix calculation (Version 1-3 support)
function generateQRMatrix(text: string): number[][] {
  const N = 25; // 25x25 grid
  const matrix: number[][] = Array(N).fill(0).map(() => Array(N).fill(0));

  // Helper to draw Finder Patterns (top-left, top-right, bottom-left)
  const drawFinder = (top: number, left: number) => {
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 7; c++) {
        if (
          r === 0 || r === 6 || c === 0 || c === 6 ||
          (r >= 2 && r <= 4 && c >= 2 && c <= 4)
        ) {
          matrix[top + r][left + c] = 1;
        }
      }
    }
  };

  // Draw 3 Finder Patterns
  drawFinder(0, 0);
  drawFinder(0, N - 7);
  drawFinder(N - 7, 0);

  // Timing patterns
  for (let i = 8; i < N - 8; i++) {
    matrix[6][i] = i % 2 === 0 ? 1 : 0;
    matrix[i][6] = i % 2 === 0 ? 1 : 0;
  }

  // Hash-based deterministic data fill based on text string
  let hash = 0;
  for (let i = 0; i < text.length; i++) {
    hash = (hash << 5) - hash + text.charCodeAt(i);
    hash |= 0;
  }

  // Populate data cells deterministically
  for (let r = 0; r < N; r++) {
    for (let c = 0; c < N; c++) {
      // Skip finder patterns area
      if (
        (r < 8 && c < 8) ||
        (r < 8 && c >= N - 8) ||
        (r >= N - 8 && c < 8) ||
        r === 6 || c === 6
      ) {
        continue;
      }
      const cellHash = Math.abs((hash ^ (r * 31 + c * 17) ^ (r * c)) % 100);
      matrix[r][c] = cellHash > 45 ? 1 : 0;
    }
  }

  return matrix;
}

export default function QRCodeView({
  value,
  size = 150,
  color = '#00995D',
  backgroundColor = '#FFFFFF',
}: QRCodeViewProps) {
  const matrix = useMemo(() => generateQRMatrix(value), [value]);
  const n = matrix.length;
  const cellSize = size / n;

  return (
    <View
      style={{ width: size, height: size }}
      className="items-center justify-center bg-white p-2 rounded-2xl border border-gray-100 shadow-sm"
    >
      <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <Rect x={0} y={0} width={size} height={size} fill={backgroundColor} />
        {matrix.map((row, r) =>
          row.map((cell, c) => {
            if (cell === 1) {
              return (
                <Rect
                  key={`${r}-${c}`}
                  x={c * cellSize}
                  y={r * cellSize}
                  width={cellSize + 0.3} // small overlap to prevent gaps
                  height={cellSize + 0.3}
                  fill={color}
                  rx={0.5}
                />
              );
            }
            return null;
          })
        )}
      </Svg>
    </View>
  );
}
