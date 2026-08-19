/**
 * Serviço de Sincronização e Persistência do Dashboard Modular estilo iOS
 * Endpoints:
 * - GET /dashboard/widgets
 * - PUT /dashboard/widgets/layout
 * - POST /dashboard/widgets/reset
 */

import { ENV } from '../../config/env';
import { httpClient } from '../httpClient';
import { DashboardLayoutDto, SaveWidgetLayoutDto } from '../dto';
import { mockDashboardLayout } from '../mock/mockDatabase';

const delay = (ms = 150) => new Promise((resolve) => setTimeout(resolve, ms));

export const widgetsService = {
  /**
   * Obtém a disposição atual dos widgets do usuário
   */
  async getDashboardLayout(): Promise<DashboardLayoutDto> {
    if (ENV.mockApiEnabled) {
      await delay(150);
      return { ...mockDashboardLayout };
    }
    return httpClient.get<DashboardLayoutDto>('/dashboard/widgets');
  },

  /**
   * Salva a nova ordem e tamanhos (Small, Medium, Large) definidos pelo usuário no modo de edição
   */
  async saveDashboardLayout(data: SaveWidgetLayoutDto): Promise<DashboardLayoutDto> {
    if (ENV.mockApiEnabled) {
      await delay(200);
      // Atualiza o estado in-memory do mock
      data.widgets.forEach((w) => {
        const target = mockDashboardLayout.widgets.find((x) => x.id === w.id);
        if (target) {
          target.size = w.size;
          target.order = w.order;
          target.isVisible = w.isVisible;
        }
      });
      mockDashboardLayout.lastSyncedAt = new Date().toISOString();
      return { ...mockDashboardLayout };
    }
    return httpClient.put<DashboardLayoutDto>('/dashboard/widgets/layout', data);
  },

  /**
   * Restaura o grid para o padrão de fábrica
   */
  async resetToDefaultLayout(): Promise<DashboardLayoutDto> {
    if (ENV.mockApiEnabled) {
      await delay(150);
      return { ...mockDashboardLayout };
    }
    return httpClient.post<DashboardLayoutDto>('/dashboard/widgets/reset');
  },
};
