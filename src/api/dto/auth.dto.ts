/**
 * DTOs de Autenticação e Segurança (Módulo A: Onboarding & Auth)
 */

export type AuthProvider = 'unimed_sso' | 'firebase' | 'email_password' | 'biometrics';

export interface LoginCredentialsDto {
  cpfOrEmail: string;
  password?: string;
  unimedCardNumber?: string;
  provider: AuthProvider;
}

export interface RegisterUserDto {
  fullName: string;
  email: string;
  cpf: string;
  phone: string;
  password?: string;
  unimedCardNumber?: string;
}

export interface AuthTokenResponseDto {
  accessToken: string;
  refreshToken: string;
  expiresIn: number; // Segundos
  tokenType: 'Bearer';
  user: UserSessionDto;
}

export interface UserSessionDto {
  id: string;
  name: string;
  firstName: string;
  email: string;
  cpf: string;
  unimedCardNumber: string;
  planName: string;
  avatarUrl?: string;
  onboardingCompleted: boolean;
  lgpdAccepted: boolean;
}

export interface LgpdConsentUpdateDto {
  termsAndPrivacy: boolean;
  aiProcessing: boolean;
  communications: boolean;
  acceptedAt: string;
  termsVersion: string;
}
