/**
 * Serviço de Perfil e Anamnese Clínica
 * Endpoints:
 * - GET /profile/me
 * - PATCH /profile/me
 * - POST /profile/anamnesis
 */

import { ENV } from '../../config/env';
import { httpClient } from '../httpClient';
import { UserProfileDto, UpdateProfileDto, AnamnesisSubmissionDto } from '../dto';
import { mockUserProfile } from '../mock/mockDatabase';

const delay = (ms = 200) => new Promise((resolve) => setTimeout(resolve, ms));

export const profileService = {
  /**
   * Obtém o perfil completo do usuário autenticado
   */
  async getProfile(): Promise<UserProfileDto> {
    if (ENV.mockApiEnabled) {
      await delay(150);
      return { ...mockUserProfile };
    }
    return httpClient.get<UserProfileDto>('/profile/me');
  },

  /**
   * Atualiza preferências de perfil, densidade visual e acessibilidade
   */
  async updateProfile(data: UpdateProfileDto): Promise<UserProfileDto> {
    if (ENV.mockApiEnabled) {
      await delay(200);
      Object.assign(mockUserProfile, data);
      return { ...mockUserProfile };
    }
    return httpClient.patch<UserProfileDto>('/profile/me', data);
  },

  /**
   * Envia os dados clínicos da anamnese inicial
   */
  async submitAnamnesis(data: AnamnesisSubmissionDto): Promise<{ success: boolean; healthScoreInitial: number }> {
    if (ENV.mockApiEnabled) {
      await delay(350);
      return { success: true, healthScoreInitial: 82 };
    }
    return httpClient.post<{ success: boolean; healthScoreInitial: number }>('/profile/anamnesis', data);
  },
};
