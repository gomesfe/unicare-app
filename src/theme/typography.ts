export type AgeProfile = 'young' | 'adult' | 'senior';

const scales = {
  young: {
    base: 14,
    h1: 28,
    h2: 24,
    h3: 20,
    body: 14,
    caption: 12,
    label: 12,
  },
  adult: {
    base: 16,
    h1: 32,
    h2: 28,
    h3: 24,
    body: 16,
    caption: 14,
    label: 14,
  },
  senior: {
    base: 20,
    h1: 40,
    h2: 36,
    h3: 32,
    body: 20,
    caption: 18,
    label: 18,
  },
};

export function getTypography(profile: AgeProfile) {
  const scale = scales[profile];
  return {
    ...scale,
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
