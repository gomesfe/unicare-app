import React, { memo } from 'react';
import { View, Pressable } from 'react-native';
import { BlurView } from 'expo-blur';
import { useRouter } from 'expo-router';
import { useTheme } from '@/src/contexts/ThemeContext';
import { AppIcon } from './AppIcon';
import { Type } from './Type';

export interface HeaderProps {
  title?: string;
  subtitle?: string;
  /** Mostra a seta de voltar (padrão: true quando `onBack` não é informado, navega via router.back()) */
  showBack?: boolean;
  onBack?: () => void;
  /** Conteúdo à direita (badge, ícone, ação) */
  right?: React.ReactNode;
  /**
   * Header "flutuante" com glassmorphism — usar quando o conteúdo rola por
   * baixo dele (headers fixos sobre uma ScrollView). Quando `false`, renderiza
   * como um header de topo comum (sem blur), como a maioria das telas hoje.
   */
  floating?: boolean;
  className?: string;
}

/**
 * Header padrão do app. Mantém a mesma estrutura (voltar · título · ação) em
 * todas as telas para que a navegação "converse" visualmente entre si.
 */
export const HeaderComponent: React.FC<HeaderProps> = ({
  title,
  subtitle,
  showBack = true,
  onBack,
  right,
  floating = false,
  className = '',
}) => {
  const router = useRouter();
  const { colorScheme } = useTheme();

  const content = (
    <View className={`flex-row items-center justify-between px-6 pt-3 pb-3 ${className}`}>
      <View className="flex-row items-center flex-1">
        {showBack && (
          <Pressable
            onPress={onBack || (() => router.back())}
            hitSlop={10}
            className="mr-3 w-9 h-9 rounded-full items-center justify-center bg-slate-100 dark:bg-white/10 active:opacity-70"
            accessibilityRole="button"
            accessibilityLabel="Voltar"
          >
            <AppIcon name="arrow-back" size={20} color={colorScheme === 'dark' ? '#FFFFFF' : '#005C40'} />
          </Pressable>
        )}
        {title ? (
          <View className="flex-1 pr-2">
            <Type variant="h3" weight="bold" numberOfLines={1}>
              {title}
            </Type>
            {subtitle ? (
              <Type variant="caption" color="text-ink-500" numberOfLines={1}>
                {subtitle}
              </Type>
            ) : null}
          </View>
        ) : null}
      </View>
      {right ? <View className="flex-row items-center gap-2">{right}</View> : null}
    </View>
  );

  if (!floating) {
    return <View className="bg-slate-50 dark:bg-black">{content}</View>;
  }

  return (
    <BlurView
      intensity={60}
      tint={colorScheme === 'dark' ? 'dark' : 'light'}
      experimentalBlurMethod="dimezisBlurView"
      className="absolute top-0 left-0 right-0 z-10 border-b border-black/5 dark:border-white/10"
    >
      {content}
    </BlurView>
  );
};

export const Header = memo(HeaderComponent);
export default Header;
