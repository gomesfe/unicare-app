/**
 * DTOs de Check-in Diário e Monitoramento de Sinais Vitais
 */

export type MoodRating = 'pessimo' | 'baixo' | 'regular' | 'bom' | 'radiante';

export interface VitalSignsDto {
  heartRateBpm?: number;
  bloodPressureSystolic?: number;
  bloodPressureDiastolic?: number;
  glucoseMgDl?: number;
  oxygenSaturationPercent?: number;
  temperatureCelsius?: number;
}

export interface DailyCheckinSubmissionDto {
  date: string; // ISO YYYY-MM-DD
  mood: MoodRating;
  energyLevel: number; // 1 - 5
  sleepHours: number;
  sleepQuality: 'ruim' | 'regular' | 'boa' | 'excelente';
  stressLevel: number; // 1 - 5
  symptoms: string[];
  vitals?: VitalSignsDto;
  notes?: string;
}

export interface DailyCheckinSummaryDto {
  id: string;
  date: string;
  mood: MoodRating;
  vitalSigns: VitalSignsDto;
  streakDays: number;
  pointsEarned: number;
  aiInsight: string;
}
