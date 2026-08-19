/**
 * DTOs do Score de Saúde Preventivo (Módulo B: Score & Inteligência Preventiva)
 */

export interface SystemScoreDto {
  id: 'cardiac' | 'cerebral' | 'pulmonary' | 'digestive' | 'endocrine' | 'immune';
  name: string;
  score: number; // 0 - 10
  maxScore: number;
  trend: number; // Ex: +0.5 ou -0.2
  status: 'excelente' | 'bom' | 'atencao' | 'critico';
  color: string;
  icon: string;
  insights: string[];
}

export interface ScoreHistoryPointDto {
  date: string; // ISO YYYY-MM-DD
  score: number; // 0 - 100
}

export interface RiskFactorDto {
  category: string;
  label: string;
  impactValue: number; // + ou -
  type: 'positive' | 'negative';
  actionableRecommendation: string;
}

export interface HealthScoreSummaryDto {
  overallScore: number; // 0 - 100
  grade: 'A+' | 'A' | 'B' | 'C' | 'D';
  gradeDescription: string;
  monthlyTrendPercent: number;
  totalPoints: number;
  maxPoints: number;
  systems: SystemScoreDto[];
  history: ScoreHistoryPointDto[];
  topImpacts: RiskFactorDto[];
  aiRecommendation: string;
}

export interface ScoreProjectionQueryDto {
  hypotheticalExerciseIncreaseMinutes?: number;
  hypotheticalSleepTargetHours?: number;
  hypotheticalSmokingCessation?: boolean;
}

export interface ScoreProjectionResultDto {
  projectedScore: number;
  scoreDelta: number;
  projectedLifespanImprovementYears: number;
  keyDrivers: string[];
}
