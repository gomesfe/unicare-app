import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';

/**
 * Utilitário seguro para acionamento de feedback tátil (Haptics).
 * Previne travamentos e exceções no React / ciclo de eventos em plataformas
 * onde haptics não está disponível (ex: Web, simuladores, dispositivos sem suporte).
 */
export const safeHaptics = {
  impact: (style: Haptics.ImpactFeedbackStyle = Haptics.ImpactFeedbackStyle.Light) => {
    if (Platform.OS === 'web') return;
    try {
      Haptics.impactAsync(style).catch(() => {});
    } catch (_) {
      // Ignora silenciosamente
    }
  },

  notification: (type: Haptics.NotificationFeedbackType = Haptics.NotificationFeedbackType.Success) => {
    if (Platform.OS === 'web') return;
    try {
      Haptics.notificationAsync(type).catch(() => {});
    } catch (_) {
      // Ignora silenciosamente
    }
  },

  selection: () => {
    if (Platform.OS === 'web') return;
    try {
      Haptics.selectionAsync().catch(() => {});
    } catch (_) {
      // Ignora silenciosamente
    }
  },
};

export default safeHaptics;
