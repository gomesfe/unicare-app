import { CardTint } from '../ui/Card';

export type { CardTint };

export type WidgetSize = 'small' | 'medium' | 'large';

export type WidgetType =
  | 'healthScore'
  | 'sleep'
  | 'water'
  | 'food'
  | 'exercise'
  | 'heart'
  | 'exams'
  | 'card';

export interface WidgetItem {
  id: string;
  type: WidgetType;
  size: WidgetSize;
  tint: CardTint;
  title: string;
  icon: string;
}

export interface GridMetrics {
  containerWidth: number;
  columnWidth: number;
  gap: number;
  padding: number;
  smallHeight: number;
  mediumHeight: number;
  largeHeight: number;
}

export interface RectLayout {
  x: number;
  y: number;
  width: number;
  height: number;
  colSpan: number;
  rowSpan: number;
}
