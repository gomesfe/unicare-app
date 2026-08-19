/**
 * UniCare API Architecture - Standard Contracts & Types
 * Padronização de envelopes de resposta HTTP, paginação e tratamento de erros.
 */

/**
 * Envelope padrão retornado por todos os endpoints da API UniCare
 */
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  timestamp: string;
}

/**
 * Envelope para listagens paginadas
 */
export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}

/**
 * Estrutura padronizada de erro da API
 */
export interface ApiError {
  statusCode: number;
  code: string;
  message: string;
  details?: Record<string, any>;
}

/**
 * Parâmetros universais de busca e paginação
 */
export interface PaginationParams {
  page?: number;
  limit?: number;
  sortBy?: string;
  order?: 'asc' | 'desc';
}

/**
 * Opções de configuração de requisição HTTP
 */
export interface RequestOptions {
  headers?: Record<string, string>;
  params?: Record<string, any>;
  timeout?: number;
  signal?: AbortSignal;
  skipAuth?: boolean;
}
