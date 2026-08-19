/**
 * DTOs de Exames e Tradução por Inteligência Artificial (Módulo C: Exames & IA)
 */

export type ExamCategory = 'sangue' | 'imagem' | 'cardiologico' | 'urina' | 'genetico' | 'outros';

export type BiomarkerStatus = 'ideal' | 'normal' | 'atencao' | 'alterado' | 'critico';

export interface BiomarkerValueDto {
  name: string;
  code?: string;
  currentValue: number;
  unit: string;
  referenceMin: number;
  referenceMax: number;
  status: BiomarkerStatus;
  plainTextExplanation: string; // Explicação em linguagem simples pela IA
  clinicalImportance: string;
}

export interface ExamItemDto {
  id: string;
  title: string;
  laboratoryName: string;
  collectionDate: string;
  category: ExamCategory;
  pdfUrl?: string;
  imageUrl?: string;
  aiProcessed: boolean;
  aiSummary: string;
  biomarkers: BiomarkerValueDto[];
  doctorName?: string;
  crm?: string;
  alertsCount: number;
  createdAt: string;
}

export interface ExamUploadRequestDto {
  fileUri: string;
  fileName: string;
  fileMimeType: string;
  collectionDate?: string;
  laboratoryName?: string;
  notes?: string;
}

export interface ExamAiAnalysisResultDto {
  examId: string;
  status: 'processing' | 'completed' | 'failed';
  confidenceScore: number;
  title: string;
  summaryInSimpleTerms: string;
  biomarkers: BiomarkerValueDto[];
  suggestedActionPlan: string[];
  recommendedSpecialists: string[];
  disclaimerLgpd: string;
}
