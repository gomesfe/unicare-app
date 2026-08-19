/**
 * Serviço de Plano de Ação Preventivo e Registro de Hábitos
 * Endpoints:
 * - GET /action-plan
 * - POST /action-plan/log
 */

import { ENV } from '../../config/env';
import { httpClient } from '../httpClient';
import { ActionPlanDto, LogHabitIntakeDto } from '../dto';
import { mockActionPlan } from '../mock/mockDatabase';

const delay = (ms = 200) => new Promise((resolve) => setTimeout(resolve, ms));

export const actionPlanService = {
  /**
   * Obtém o plano de ação e metas do dia
   */
  async getTodayPlan(): Promise<ActionPlanDto> {
    if (ENV.mockApiEnabled) {
      await delay(150);
      return { ...mockActionPlan };
    }
    return httpClient.get<ActionPlanDto>('/action-plan');
  },

  /**
   * Registra uma nova ingestão/progresso (ex: +250ml de água, passos adicionais, calorias)
   */
  async logHabit(data: LogHabitIntakeDto): Promise<ActionPlanDto> {
    if (ENV.mockApiEnabled) {
      await delay(200);
      const targetHabit = mockActionPlan.habits.find((h) => h.category === data.category);
      if (targetHabit) {
        targetHabit.currentValue += data.amount;
        if (targetHabit.currentValue >= targetHabit.targetValue) {
          targetHabit.completed = true;
        }
        if (data.category === 'water') {
          targetHabit.historyToday.push({
            time: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
            amount: data.amount,
          });
        }
      }
      return { ...mockActionPlan };
    }
    return httpClient.post<ActionPlanDto>('/action-plan/log', data);
  },
};
