/**
 * UniCare — Typography System
 * Re-exports from ageProfiles for backward compatibility.
 */

import { DisplayMode, DISPLAY_PROFILES } from './ageProfiles';

export type { DisplayMode as AgeProfile } from './ageProfiles';
export { TYPE_SCALE_BASE } from './ageProfiles';

const legacyMap: Record<string, DisplayMode> = {
  young: 'compact',
  adult: 'balanced',
  senior: 'expanded',
  compact: 'compact',
  balanced: 'balanced',
  expanded: 'expanded',
};

export function resolveDisplayMode(input: string): DisplayMode {
  return legacyMap[input] ?? 'balanced';
}

export function getTypography(profile: string) {
  const mode = resolveDisplayMode(profile);
  const dp = DISPLAY_PROFILES[mode];
  const scale = dp.fontScale;

  const base = {
    base: Math.round(15 * scale),
    h1: Math.round(32 * scale),
    h2: Math.round(26 * scale),
    h3: Math.round(21 * scale),
    body: Math.round(15 * scale),
    bodySmall: Math.round(13 * scale),
    caption: Math.round(11 * scale),
    label: Math.round(13 * scale),
  };

  return {
    ...base,
    lineHeight: {
      tight: 1.2,
      normal: 1.5,
      relaxed: 1.75,
    },
    letterSpacing: {
      tight: -0.5,
      normal: 0,
      wide: 0.5,
    }
  };
}
