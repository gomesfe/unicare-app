/**
 * DTOs do Plano de Ação Preventivo e Metas Diárias
 */

export interface HabitProgressDto {
  id: string;
  category: 'water' | 'sleep' | 'exercise' | 'food' | 'mindfulness';
  title: string;
  targetValue: number;
  currentValue: number;
  unit: string;
  completed: boolean;
  historyToday: Array<{ time: string; amount: number }>;
}

export interface ActionPlanDto {
  date: string;
  habits: HabitProgressDto[];
  dailyProgressPercentage: number;
  aiSuggestedFocus: string;
  weeklyTargetCompletionRate: number;
}

export interface LogHabitIntakeDto {
  category: 'water' | 'food' | 'exercise' | 'sleep';
  amount: number;
  unit?: string;
  notes?: string;
}
