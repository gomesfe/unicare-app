/**
 * Serviço de Check-in Diário e Monitoramento de Sinais Vitais
 * Endpoints:
 * - POST /checkin
 * - GET /checkin/today
 */

import { ENV } from '../../config/env';
import { httpClient } from '../httpClient';
import { DailyCheckinSubmissionDto, DailyCheckinSummaryDto } from '../dto';

const delay = (ms = 200) => new Promise((resolve) => setTimeout(resolve, ms));

export const checkinService = {
  /**
   * Registra o check-in diário com humor, energia, sintomas e sinais vitais
   */
  async submitCheckin(data: DailyCheckinSubmissionDto): Promise<DailyCheckinSummaryDto> {
    if (ENV.mockApiEnabled) {
      await delay(250);
      return {
        id: `chk_${Date.now()}`,
        date: data.date,
        mood: data.mood,
        vitalSigns: data.vitals || { heartRateBpm: 72 },
        streakDays: 6,
        pointsEarned: 25,
        aiInsight: 'Seu humor e frequência em repouso estão alinhados com uma rotina estável.',
      };
    }
    return httpClient.post<DailyCheckinSummaryDto>('/checkin', data);
  },

  /**
   * Obtém o check-in realizado na data atual, se houver
   */
  async getTodayCheckin(): Promise<DailyCheckinSummaryDto | null> {
    if (ENV.mockApiEnabled) {
      await delay(150);
      return {
        id: 'chk_today',
        date: new Date().toISOString().split('T')[0],
        mood: 'radiante',
        vitalSigns: { heartRateBpm: 72, bloodPressureSystolic: 120, bloodPressureDiastolic: 80 },
        streakDays: 5,
        pointsEarned: 25,
        aiInsight: 'Excelente consistência nesta semana.',
      };
    }
    return httpClient.get<DailyCheckinSummaryDto | null>('/checkin/today');
  },
};
