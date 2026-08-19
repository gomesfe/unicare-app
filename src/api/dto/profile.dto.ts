/**
 * DTOs de Perfil, Acessibilidade e Anamnese Clínica
 */

export type GenderIdentity =
  | 'mulher_cis'
  | 'homem_cis'
  | 'mulher_trans'
  | 'homem_trans'
  | 'nao_binario'
  | 'outro'
  | 'prefiro_nao_informar';

export type DisplayDensity = 'compact' | 'balanced' | 'expanded';

export interface UserProfileDto {
  id: string;
  name: string;
  firstName: string;
  email: string;
  birthDate?: string;
  genderIdentity: GenderIdentity;
  customGenderDescription?: string;
  displayDensity: DisplayDensity;
  fontScaleOverride?: number;
  darkMode: boolean;
  totalPoints: number;
}

export interface UpdateProfileDto {
  name?: string;
  genderIdentity?: GenderIdentity;
  customGenderDescription?: string;
  displayDensity?: DisplayDensity;
  fontScaleOverride?: number | null;
  darkMode?: boolean;
}

export interface AnamnesisSubmissionDto {
  familyHistory: string[];
  chronicConditions: string[];
  allergies: string[];
  currentMedications: string[];
  smokingStatus: 'never' | 'former' | 'current';
  alcoholConsumption: 'none' | 'occasional' | 'regular';
  physicalActivityFrequency: 'sedentary' | 'light' | 'moderate' | 'intense';
  sleepAverageHours: number;
}
