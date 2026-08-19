import { Dimensions } from 'react-native';
import { WidgetSize, GridMetrics, RectLayout } from './types';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export const DEFAULT_PADDING = 16;
export const DEFAULT_GAP = 12;

export function getGridMetrics(
  containerWidth: number = SCREEN_WIDTH - DEFAULT_PADDING * 2,
  gap: number = DEFAULT_GAP
): GridMetrics {
  'worklet';
  const columnWidth = Math.floor((containerWidth - gap) / 2);
  const smallHeight = columnWidth; // 1x1: Quadrado (~170px)
  const mediumHeight = 118; // 2x1: Retangular Largo (~118px)
  const largeHeight = Math.floor(columnWidth * 1.52); // 2x2: Bloco Grande (~260px)

  return {
    containerWidth,
    columnWidth,
    gap,
    padding: DEFAULT_PADDING,
    smallHeight,
    mediumHeight,
    largeHeight,
  };
}

/**
 * Retorna as dimensões (largura e altura em pixels) para um determinado WidgetSize.
 * Marcado com 'worklet' para execução síncrona na UI thread sem pontes.
 */
export function getWidgetDimensions(
  size: WidgetSize,
  metrics: GridMetrics
): { width: number; height: number; colSpan: number } {
  'worklet';
  switch (size) {
    case 'small':
      return {
        width: metrics.columnWidth,
        height: metrics.smallHeight,
        colSpan: 1,
      };
    case 'medium':
      return {
        width: metrics.containerWidth,
        height: metrics.mediumHeight,
        colSpan: 2,
      };
    case 'large':
      return {
        width: metrics.containerWidth,
        height: metrics.largeHeight,
        colSpan: 2,
      };
    default:
      return {
        width: metrics.columnWidth,
        height: metrics.smallHeight,
        colSpan: 1,
      };
  }
}

/**
 * Calcula em tempo real o encaixe (snap) do tamanho durante o gesto de redimensionamento.
 */
export function calculateSnapSize(
  draggedWidth: number,
  draggedHeight: number,
  metrics: GridMetrics
): WidgetSize {
  'worklet';
  const widthRatio = draggedWidth / metrics.containerWidth;
  const heightRatio = draggedHeight / metrics.largeHeight;

  if (widthRatio > 0.62) {
    if (heightRatio > 0.60) {
      return 'large';
    }
    return 'medium';
  }

  return 'small';
}
