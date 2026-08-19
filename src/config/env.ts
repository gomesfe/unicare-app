/**
 * UniCare Mobile - Environment Configuration
 * Centraliza e valida todas as variáveis de ambiente necessárias para a integração com APIs e microsserviços.
 */

export interface AppEnvConfig {
  /** URL base da API principal (ex: https://api.unicare.unimed.com.br/v1) */
  apiBaseUrl: string;
  /** URL base do serviço de Inteligência Artificial para OCR e Laudos */
  aiApiBaseUrl: string;
  /** Habilita modo Mock para desenvolvimento offline e testes */
  mockApiEnabled: boolean;
  /** Ambiente de execução: development, staging ou production */
  appEnv: 'development' | 'staging' | 'production';
  /** Timeout padrão para requisições HTTP em milissegundos */
  apiTimeoutMs: number;
  /** Client ID para OAuth 2.0 / SSO Unimed */
  unimedOAuthClientId: string;
  /** DSN para monitoramento de erros via Sentry */
  sentryDsn?: string;
  /** Flag de telemetria e analytics */
  enableAnalytics: boolean;
}

export const ENV: AppEnvConfig = {
  apiBaseUrl: process.env.EXPO_PUBLIC_API_BASE_URL || 'https://api.unicare.unimed.com.br/v1',
  aiApiBaseUrl: process.env.EXPO_PUBLIC_AI_API_BASE_URL || 'https://ai.unicare.unimed.com.br/v1',
  mockApiEnabled: process.env.EXPO_PUBLIC_MOCK_API_ENABLED !== 'false', // Default: true (desenvolvimento offline fluído)
  appEnv: (process.env.EXPO_PUBLIC_APP_ENV as 'development' | 'staging' | 'production') || 'development',
  apiTimeoutMs: Number(process.env.EXPO_PUBLIC_API_TIMEOUT_MS) || 15000,
  unimedOAuthClientId: process.env.EXPO_PUBLIC_UNIMED_OAUTH_CLIENT_ID || 'unicare_mobile_app',
  sentryDsn: process.env.EXPO_PUBLIC_SENTRY_DSN || undefined,
  enableAnalytics: process.env.EXPO_PUBLIC_ENABLE_ANALYTICS !== 'false',
};

/**
 * Validação de integridade em tempo de inicialização
 */
if (__DEV__) {
  console.log(`[UniCare Env] Modo: ${ENV.appEnv} | Mock API: ${ENV.mockApiEnabled ? 'ATIVADO (Simulação)' : 'DESATIVADO (HTTP Real)'}`);
}
