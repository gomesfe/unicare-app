/**
 * Serviço de Carteirinha Digital Unimed e Telemedicina 24h
 * Endpoints:
 * - GET /card/digital
 * - POST /card/telemedicine/request-room
 */

import { ENV } from '../../config/env';
import { httpClient } from '../httpClient';
import { DigitalHealthCardDto, TelemedicineRoomDto } from '../dto';
import { mockDigitalCard } from '../mock/mockDatabase';

const delay = (ms = 200) => new Promise((resolve) => setTimeout(resolve, ms));

export const cardService = {
  /**
   * Obtém os dados completos e token QR Code da carteirinha digital
   */
  async getDigitalCard(): Promise<DigitalHealthCardDto> {
    if (ENV.mockApiEnabled) {
      await delay(150);
      return { ...mockDigitalCard };
    }
    return httpClient.get<DigitalHealthCardDto>('/card/digital');
  },

  /**
   * Solicita entrada na fila do Pronto Atendimento Virtual / Telemedicina 24h
   */
  async requestTelemedicineRoom(): Promise<TelemedicineRoomDto> {
    if (ENV.mockApiEnabled) {
      await delay(400);
      return {
        sessionId: `tele_${Date.now()}`,
        doctorName: 'Dr. Lucas Ribeiro',
        specialty: 'Clínica Médica Geral - Plantão 24h',
        waitingQueuePosition: 2,
        estimatedWaitMinutes: 4,
        joinUrl: 'https://telemedicina.unimed.com.br/room/live_demo',
      };
    }
    return httpClient.post<TelemedicineRoomDto>('/card/telemedicine/request-room');
  },
};
