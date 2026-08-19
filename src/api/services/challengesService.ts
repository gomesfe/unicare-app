/**
 * Serviço de Gamificação, Desafios e Clube de Benefícios
 * Endpoints:
 * - GET /challenges
 * - GET /rewards
 * - GET /badges
 * - POST /rewards/:id/claim
 */

import { ENV } from '../../config/env';
import { httpClient } from '../httpClient';
import { ChallengeDto, RewardDto, BadgeDto, ClaimRewardResponseDto } from '../dto';
import { mockChallenges, mockRewards, mockBadges } from '../mock/mockDatabase';

const delay = (ms = 200) => new Promise((resolve) => setTimeout(resolve, ms));

export const challengesService = {
  /**
   * Lista todos os desafios ativos da semana
   */
  async getChallenges(): Promise<ChallengeDto[]> {
    if (ENV.mockApiEnabled) {
      await delay(150);
      return [...mockChallenges];
    }
    return httpClient.get<ChallengeDto[]>('/challenges');
  },

  /**
   * Lista os cupons e recompensas disponíveis para resgate
   */
  async getRewards(): Promise<RewardDto[]> {
    if (ENV.mockApiEnabled) {
      await delay(150);
      return [...mockRewards];
    }
    return httpClient.get<RewardDto[]>('/rewards');
  },

  /**
   * Lista todas as medalhas e conquistas do usuário
   */
  async getBadges(): Promise<BadgeDto[]> {
    if (ENV.mockApiEnabled) {
      await delay(150);
      return [...mockBadges];
    }
    return httpClient.get<BadgeDto[]>('/badges');
  },

  /**
   * Realiza o resgate de uma recompensa utilizando pontos
   */
  async claimReward(rewardId: string): Promise<ClaimRewardResponseDto> {
    if (ENV.mockApiEnabled) {
      await delay(300);
      return {
        voucherCode: `UNIMED-${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
        expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString('pt-BR'),
        instructions: 'Apresente este código no caixa ou insira no campo de cupom no site parceiro.',
        remainingPoints: 550,
      };
    }
    return httpClient.post<ClaimRewardResponseDto>(`/rewards/${rewardId}/claim`);
  },
};
