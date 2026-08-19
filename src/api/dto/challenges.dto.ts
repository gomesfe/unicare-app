/**
 * DTOs de Desafios, Gamificação e Clube de Benefícios (Módulo D: Gamificação & Recompensas)
 */

export interface ChallengeDto {
  id: string;
  icon: string;
  title: string;
  description: string;
  target: number;
  progress: number;
  unit: string;
  rewardPoints: number;
  category: 'hydration' | 'sleep' | 'checkin' | 'exercise';
  deadlineDate?: string;
  completed: boolean;
}

export interface RewardDto {
  id: string;
  icon: string;
  title: string;
  description: string;
  costPoints: number;
  available: boolean;
  partnerName: string;
  discountPercentage?: number;
  category: 'farmacia' | 'academia' | 'alimentacao' | 'telemedicina';
}

export interface BadgeDto {
  id: string;
  icon: string;
  title: string;
  description: string;
  unlockedAt?: string;
  unlocked: boolean;
}

export interface ClaimRewardResponseDto {
  voucherCode: string;
  expiresAt: string;
  instructions: string;
  remainingPoints: number;
}
