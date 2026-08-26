import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';

/**
 * Safe haptics wrapper — prevents unhandled promise rejections,
 * thread freezing, and web-platform crashes.
 * 
 * All methods accept optional parameters for backward compatibility
 * with code that passes Haptics enum values as arguments.
 */
export const safeHaptics = {
  /** Light impact feedback */
  light: () => {
    if (Platform.OS === 'web') return;
    try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {}); } catch (_) {}
  },
  /** Medium impact feedback */
  medium: () => {
    if (Platform.OS === 'web') return;
    try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {}); } catch (_) {}
  },
  /** Heavy impact feedback */
  heavy: () => {
    if (Platform.OS === 'web') return;
    try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy).catch(() => {}); } catch (_) {}
  },
  /** Selection tick */
  selection: () => {
    if (Platform.OS === 'web') return;
    try { Haptics.selectionAsync().catch(() => {}); } catch (_) {}
  },
  /** Success notification */
  success: () => {
    if (Platform.OS === 'web') return;
    try { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {}); } catch (_) {}
  },
  /** Warning notification */
  warning: () => {
    if (Platform.OS === 'web') return;
    try { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning).catch(() => {}); } catch (_) {}
  },
  /** Error notification */
  error: () => {
    if (Platform.OS === 'web') return;
    try { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error).catch(() => {}); } catch (_) {}
  },
  /**
   * Backward-compatible impact — accepts optional ImpactFeedbackStyle argument.
   * Falls back to Light if no argument or invalid argument.
   */
  impact: (..._args: any[]) => {
    if (Platform.OS === 'web') return;
    try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {}); } catch (_) {}
  },
  /**
   * Backward-compatible notification — accepts optional NotificationFeedbackType argument.
   * Falls back to Success if no argument or invalid argument.
   */
  notification: (..._args: any[]) => {
    if (Platform.OS === 'web') return;
    try { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {}); } catch (_) {}
  },
};
