import React, { memo } from 'react';
import { View } from 'react-native';
import { Type } from './Type';

export type BadgeTone = 'neutral' | 'success' | 'warning' | 'danger' | 'info' | 'orange' | 'yellow' | 'pink' | 'purple' | 'citrus';

export interface BadgeProps {
  label: string;
  tone?: BadgeTone;
  size?: 'sm' | 'md';
  icon?: React.ReactNode;
  className?: string;
}

const TONE_STYLES: Record<BadgeTone, { bg: string; text: string }> = {
  neutral: { bg: 'bg-slate-100 dark:bg-cardDark2', text: 'text-slate-600 dark:text-slate-300' },
  success: { bg: 'bg-[#00995D]/10 dark:bg-[#00995D]/20', text: 'text-[#005C40] dark:text-[#B1D34B]' },
  warning: { bg: 'bg-amber-100 dark:bg-amber-950', text: 'text-amber-700 dark:text-amber-300' },
  danger: { bg: 'bg-red-100 dark:bg-red-950', text: 'text-red-700 dark:text-red-300' },
  info: { bg: 'bg-sky-100 dark:bg-sky-950', text: 'text-sky-700 dark:text-sky-300' },
  orange: { bg: 'bg-orange-100 dark:bg-orange-950', text: 'text-orange-700 dark:text-orange-300' },
  yellow: { bg: 'bg-amber-100 dark:bg-amber-950', text: 'text-amber-700 dark:text-amber-300' },
  pink: { bg: 'bg-pink-100 dark:bg-pink-950', text: 'text-pink-700 dark:text-pink-300' },
  purple: { bg: 'bg-purple-100 dark:bg-purple-950', text: 'text-purple-700 dark:text-purple-300' },
  citrus: { bg: 'bg-lime-100 dark:bg-lime-950', text: 'text-lime-700 dark:text-lime-300' },
};

/** Badge/label curto e reutilizável — estados, tags e indicadores em todo o app. */
export const BadgeComponent: React.FC<BadgeProps> = ({ label, tone = 'neutral', size = 'md', icon, className = '' }) => {
  const toneStyle = TONE_STYLES[tone] || TONE_STYLES.neutral;
  const padding = size === 'sm' ? 'px-2 py-0.5' : 'px-2.5 py-1';

  return (
    <View className={`self-start flex-row items-center gap-1 rounded-pill ${padding} ${toneStyle.bg} ${className}`}>
      {icon}
      <Type variant={size === 'sm' ? 'caption' : 'bodySmall'} weight="bold" className={toneStyle.text}>
        {label}
      </Type>
    </View>
  );
};

export const Badge = memo(BadgeComponent);
export default Badge;
