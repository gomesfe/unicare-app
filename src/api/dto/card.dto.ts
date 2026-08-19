/**
 * DTOs de Carteirinha Digital Unimed e Telemedicina 24h
 */

export interface DigitalHealthCardDto {
  beneficiaryName: string;
  cardNumber: string;
  planName: string;
  planCode: string;
  validUntil: string;
  segmentation: string; // Ex: Ambulatorial + Hospitalar com Obstetrícia
  accommodation: 'Enfermaria' | 'Apartamento';
  nationalCoverage: boolean;
  ansRegisterNumber: string;
  qrCodeToken: string;
  hasCarencia: boolean;
  carencias: Array<{ service: string; availableFrom: string }>;
}

export interface TelemedicineRoomDto {
  sessionId: string;
  doctorName: string;
  specialty: string;
  waitingQueuePosition: number;
  estimatedWaitMinutes: number;
  joinUrl: string;
}
