/**
 * UniCare Core HTTP Client
 * Cliente REST modular com tratamento de headers de segurança, timeouts, correlação e modo Mock.
 */

import { ENV } from '../config/env';
import { ApiResponse, ApiError, RequestOptions } from './types';

class HttpClient {
  private baseUrl: string;
  private token: string | null = null;

  constructor(baseUrl: string = ENV.apiBaseUrl) {
    this.baseUrl = baseUrl;
  }

  /**
   * Configura o token JWT Bearer na sessão ativa
   */
  public setAuthToken(token: string | null) {
    this.token = token;
  }

  public getAuthToken(): string | null {
    return this.token;
  }

  /**
   * Método interno para execução de requisições Fetch
   */
  private async request<T>(
    endpoint: string,
    method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE',
    body?: any,
    options: RequestOptions = {},
  ): Promise<T> {
    const url = endpoint.startsWith('http') ? endpoint : `${this.baseUrl}${endpoint}`;

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      'X-App-Version': '1.0.0',
      'X-Platform': 'mobile',
      'X-Correlation-ID': `req_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      ...options.headers,
    };

    if (this.token && !options.skipAuth) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }

    const controller = new AbortController();
    const timeout = options.timeout || ENV.apiTimeoutMs;
    const timeoutId = setTimeout(() => controller.abort(), timeout);

    try {
      const response = await fetch(url, {
        method,
        headers,
        body: body ? JSON.stringify(body) : undefined,
        signal: options.signal || controller.signal,
      });

      clearTimeout(timeoutId);

      // Tratamento de respostas sem conteúdo (ex: 204 No Content)
      if (response.status === 204) {
        return {} as T;
      }

      const responseData = await response.json();

      if (!response.ok) {
        const error: ApiError = {
          statusCode: response.status,
          code: responseData?.code || 'HTTP_ERROR',
          message: responseData?.message || `Erro na requisição (${response.status})`,
          details: responseData?.details,
        };
        throw error;
      }

      // Se a resposta vier envolvida em { success, data }, desempacota o payload
      if (responseData && typeof responseData === 'object' && 'data' in responseData) {
        return responseData.data as T;
      }

      return responseData as T;
    } catch (err: any) {
      clearTimeout(timeoutId);

      if (err.name === 'AbortError') {
        const timeoutError: ApiError = {
          statusCode: 408,
          code: 'TIMEOUT_ERROR',
          message: `A requisição excedeu o tempo limite de ${timeout / 1000}s. Verifique sua conexão.`,
        };
        throw timeoutError;
      }

      if (err.statusCode) {
        throw err;
      }

      // Erros de rede ou conexão offline
      const networkError: ApiError = {
        statusCode: 0,
        code: 'NETWORK_ERROR',
        message: err.message || 'Falha de conexão com os servidores UniCare. Verifique sua internet.',
      };
      throw networkError;
    }
  }

  public get<T>(endpoint: string, options?: RequestOptions): Promise<T> {
    return this.request<T>(endpoint, 'GET', undefined, options);
  }

  public post<T>(endpoint: string, body?: any, options?: RequestOptions): Promise<T> {
    return this.request<T>(endpoint, 'POST', body, options);
  }

  public put<T>(endpoint: string, body?: any, options?: RequestOptions): Promise<T> {
    return this.request<T>(endpoint, 'PUT', body, options);
  }

  public patch<T>(endpoint: string, body?: any, options?: RequestOptions): Promise<T> {
    return this.request<T>(endpoint, 'PATCH', body, options);
  }

  public delete<T>(endpoint: string, options?: RequestOptions): Promise<T> {
    return this.request<T>(endpoint, 'DELETE', undefined, options);
  }
}

/**
 * Instância única singleton do HttpClient para uso em toda a aplicação
 */
export const httpClient = new HttpClient();
