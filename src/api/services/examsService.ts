/**
 * Serviço de Exames e Tradução por Inteligência Artificial
 * Endpoints:
 * - GET /exams
 * - GET /exams/:id
 * - POST /exams/upload-and-analyze
 */

import { ENV } from '../../config/env';
import { httpClient } from '../httpClient';
import { ExamItemDto, ExamUploadRequestDto, ExamAiAnalysisResultDto } from '../dto';
import { mockExamsList } from '../mock/mockDatabase';

const delay = (ms = 300) => new Promise((resolve) => setTimeout(resolve, ms));

export const examsService = {
  /**
   * Lista o histórico de exames do beneficiário
   */
  async getExamsList(): Promise<ExamItemDto[]> {
    if (ENV.mockApiEnabled) {
      await delay(200);
      return [...mockExamsList];
    }
    return httpClient.get<ExamItemDto[]>('/exams');
  },

  /**
   * Obtém os detalhes e biomarcadores traduzidos de um exame específico
   */
  async getExamById(id: string): Promise<ExamItemDto | null> {
    if (ENV.mockApiEnabled) {
      await delay(150);
      const found = mockExamsList.find((e) => e.id === id);
      return found ? { ...found } : null;
    }
    return httpClient.get<ExamItemDto>(`/exams/${id}`);
  },

  /**
   * Faz upload de arquivo PDF/Foto do laudo e aciona o pipeline de OCR + IA UniCare
   */
  async uploadAndAnalyze(request: ExamUploadRequestDto): Promise<ExamAiAnalysisResultDto> {
    if (ENV.mockApiEnabled) {
      // Simula processamento da IA por 1 segundo
      await delay(1000);
      return {
        examId: `ex_${Date.now()}`,
        status: 'completed',
        confidenceScore: 0.98,
        title: 'Hemograma Completo com IA',
        summaryInSimpleTerms: 'Seu exame indica excelente contagem de glóbulos vermelhos e brancos. Nenhum sinal de infecção ou anemia.',
        biomarkers: mockExamsList[0].biomarkers,
        suggestedActionPlan: ['Manter hidratação regular', 'Realizar próximo check-up de rotina em 6 meses'],
        recommendedSpecialists: ['Clínica Médica Geral'],
        disclaimerLgpd: 'Processamento realizado sob termos explícitos da LGPD (Art. 11). Este relatório não substitui uma consulta médica formal.',
      };
    }

    // No backend real, envia como FormData multipart ou URL assinada S3/GCS
    return httpClient.post<ExamAiAnalysisResultDto>('/exams/upload-and-analyze', request);
  },
};
