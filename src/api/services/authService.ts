/**
 * Serviço de Autenticação e Segurança (Auth & LGPD)
 * Endpoints:
 * - POST /auth/login
 * - POST /auth/register
 * - POST /auth/logout
 * - POST /auth/lgpd-consent
 */

import { ENV } from '../../config/env';
import { httpClient } from '../httpClient';
import {
  LoginCredentialsDto,
  RegisterUserDto,
  AuthTokenResponseDto,
  LgpdConsentUpdateDto,
} from '../dto';
import { mockCurrentUser } from '../mock/mockDatabase';

const delay = (ms = 250) => new Promise((resolve) => setTimeout(resolve, ms));

export const authService = {
  /**
   * Realiza login por CPF, E-mail ou Credenciais Unimed
   */
  async login(credentials: LoginCredentialsDto): Promise<AuthTokenResponseDto> {
    if (ENV.mockApiEnabled) {
      await delay(300);
      const response: AuthTokenResponseDto = {
        accessToken: 'mock_jwt_token_maria_clara_2026',
        refreshToken: 'mock_refresh_token_2026',
        expiresIn: 3600,
        tokenType: 'Bearer',
        user: { ...mockCurrentUser },
      };
      httpClient.setAuthToken(response.accessToken);
      return response;
    }
    const response = await httpClient.post<AuthTokenResponseDto>('/auth/login', credentials, { skipAuth: true });
    httpClient.setAuthToken(response.accessToken);
    return response;
  },

  /**
   * Registra um novo beneficiário
   */
  async register(data: RegisterUserDto): Promise<AuthTokenResponseDto> {
    if (ENV.mockApiEnabled) {
      await delay(300);
      const response: AuthTokenResponseDto = {
        accessToken: 'mock_jwt_token_new_user_2026',
        refreshToken: 'mock_refresh_token_2026',
        expiresIn: 3600,
        tokenType: 'Bearer',
        user: {
          id: `usr_${Date.now()}`,
          name: data.fullName,
          firstName: data.fullName.split(' ')[0],
          email: data.email,
          cpf: data.cpf,
          unimedCardNumber: data.unimedCardNumber || '0054 0000 0000 0000 0',
          planName: 'Unimed Saúde Individual',
          onboardingCompleted: false,
          lgpdAccepted: false,
        },
      };
      httpClient.setAuthToken(response.accessToken);
      return response;
    }
    const response = await httpClient.post<AuthTokenResponseDto>('/auth/register', data, { skipAuth: true });
    httpClient.setAuthToken(response.accessToken);
    return response;
  },

  /**
   * Envia o aceite granular dos termos da LGPD
   */
  async updateLgpdConsent(consent: LgpdConsentUpdateDto): Promise<{ success: boolean }> {
    if (ENV.mockApiEnabled) {
      await delay(150);
      mockCurrentUser.lgpdAccepted = consent.termsAndPrivacy && consent.aiProcessing;
      return { success: true };
    }
    return httpClient.post<{ success: boolean }>('/auth/lgpd-consent', consent);
  },

  /**
   * Encerra a sessão ativa
   */
  async logout(): Promise<void> {
    if (ENV.mockApiEnabled) {
      await delay(100);
      httpClient.setAuthToken(null);
      return;
    }
    try {
      await httpClient.post('/auth/logout');
    } finally {
      httpClient.setAuthToken(null);
    }
  },
};
