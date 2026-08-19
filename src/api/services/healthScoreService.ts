/**
 * Serviço do Health Score & Inteligência Preventiva
 * Endpoints:
 * - GET /health-score/summary
 * - GET /health-score/history
 * - POST /health-score/projection
 */

import { ENV } from '../../config/env';
import { httpClient } from '../httpClient';
import {
  HealthScoreSummaryDto,
  ScoreProjectionQueryDto,
  ScoreProjectionResultDto,
} from '../dto';
import { mockHealthScore } from '../mock/mockDatabase';

const delay = (ms = 200) => new Promise((resolve) => setTimeout(resolve, ms));

export const healthScoreService = {
  /**
   * Obtém o resumo consolidado do Health Score, sistemas e recomendações da IA
   */
  async getSummary(): Promise<HealthScoreSummaryDto> {
    if (ENV.mockApiEnabled) {
      await delay(200);
      return { ...mockHealthScore };
    }
    return httpClient.get<HealthScoreSummaryDto>('/health-score/summary');
  },

  /**
   * Executa a simulação preditiva de longevidade e impacto de novos hábitos (Simulador de Longevidade)
   */
  async calculateProjection(params: ScoreProjectionQueryDto): Promise<ScoreProjectionResultDto> {
    if (ENV.mockApiEnabled) {
      await delay(300);
      const bonusExercise = (params.hypotheticalExerciseIncreaseMinutes || 0) * 0.15;
      const bonusSleep = (params.hypotheticalSleepTargetHours || 0) > 7 ? 4 : 0;
      const totalDelta = Math.min(18, Math.round(bonusExercise + bonusSleep));

      return {
        projectedScore: Math.min(100, mockHealthScore.overallScore + totalDelta),
        scoreDelta: totalDelta,
        projectedLifespanImprovementYears: Number((totalDelta * 0.25).toFixed(1)),
        keyDrivers: [
          'Redução da variabilidade de pressão arterial',
          'Otimização do ciclo circadiano e recuperação celular',
          'Aumento da capacidade de metabolização de glicose',
        ],
      };
    }
    return httpClient.post<ScoreProjectionResultDto>('/health-score/projection', params);
  },
};
