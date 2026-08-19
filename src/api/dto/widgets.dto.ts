/**
 * DTOs de Customização de Widgets Modulares (Dashboard iOS)
 */

import { WidgetSize, CardTint } from '@/src/components/modular-grid/types';

export interface WidgetConfigDto {
  id: string;
  type: string;
  title: string;
  size: WidgetSize;
  order: number;
  tint: CardTint;
  isVisible: boolean;
  minSize: WidgetSize;
  maxSize: WidgetSize;
}

export interface DashboardLayoutDto {
  userId: string;
  widgets: WidgetConfigDto[];
  lastSyncedAt: string;
}

export interface SaveWidgetLayoutDto {
  widgets: Array<{
    id: string;
    size: WidgetSize;
    order: number;
    isVisible: boolean;
  }>;
}
