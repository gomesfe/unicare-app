import React, { useCallback, memo } from 'react';
import { View, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { safeHaptics } from '@/src/utils/haptics';
import { Type } from '@/src/components/ui/Type';
import { Card } from '@/src/components/ui/Card';
import { AppIcon, IconName } from '@/src/components/ui/AppIcon';
import { useAppStore } from '@/src/theme/useAppStore';

const MenuItem = memo(({
  icon,
  label,
  subtitle,
  border,
  danger,
  onPress,
}: {
  icon: IconName;
  label: string;
  subtitle: string;
  border?: boolean;
  danger?: boolean;
  onPress: () => void;
}) => {
  return (
    <Pressable
      onPress={() => {
        safeHaptics.impact();
        onPress();
      }}
      className={`flex-row items-center p-4 active:bg-slate-100 dark:active:bg-slate-800/60 ${
        border ? 'border-t border-slate-100 dark:border-slate-800' : ''
      }`}
    >
      <View
        className={`w-10 h-10 rounded-2xl items-center justify-center mr-3 ${
          danger
            ? 'bg-danger-100 dark:bg-danger-900/30'
            : 'bg-slate-100 dark:bg-slate-800'
        }`}
      >
        <AppIcon
          name={icon}
          size={20}
          color={danger ? '#EF4444' : '#00995D'}
        />
      </View>
      <View className="flex-1">
        <Type
          variant="bodySmall"
          weight="bold"
          color={danger ? 'text-danger-500' : 'text-ink-900 dark:text-white'}
        >
          {label}
        </Type>
        <Type variant="caption" color="text-ink-400">{subtitle}</Type>
      </View>
      <AppIcon name="chevron-right" size={18} color="#94A3B8" />
    </Pressable>
  );
});

MenuItem.displayName = 'MenuItem';

/**
 * Tela 11/14 — Perfil do Usuário (Módulo C)
 * Design moderno iOS com subcomponentes memoizados.
 */
export default function ProfileTabScreen() {
  const router = useRouter();
  const profile = useAppStore((s) => s.profile);
  const user = useAppStore((s) => s.user);

  const userInitials = user?.name
    ? user.name.split(' ').map((n) => n[0]).filter(Boolean).slice(0, 2).join('').toUpperCase()
    : 'UC';
  const userName = user?.name || 'Beneficiário Unimed';
  const userSubtitle = user?.planName
    ? `${user.planName}${user.cpf ? ` · ${user.cpf}` : ''}`
    : 'Plano Unimed Nacional · Beneficiário';

  const handleLogout = useCallback(() => {
    safeHaptics.impact(Haptics.ImpactFeedbackStyle.Medium);
    router.replace('/(auth)/login');
  }, [router]);

  return (
    <SafeAreaView className="flex-1 bg-slate-50 dark:bg-backgroundDark">
      <View className="px-6 pt-3 pb-2">
        <Type variant="h2" weight="bold">Meu Perfil</Type>
      </View>

      <ScrollView contentContainerClassName="px-6 pt-2 pb-28" showsVerticalScrollIndicator={false}>
        {/* Card do Usuário */}
        <Card delay={0} className="items-center py-6 mb-4 rounded-3xl">
          <View className="w-20 h-20 rounded-full bg-[#00995D] items-center justify-center mb-3 shadow-md shadow-[#00995D]/20">
            <Type variant="display" weight="bold" color="text-white">{userInitials}</Type>
          </View>
          <Type variant="h2" weight="bold">{userName}</Type>
          <Type variant="bodySmall" color="text-ink-500" className="mt-0.5">
            {userSubtitle}
          </Type>
          <View className="mt-2 bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full border border-slate-200 dark:border-slate-700">
            <Type variant="caption" color="text-[#00995D] dark:text-[#B1D34B]" weight="bold">
              {profile?.label || 'Modo Equilibrado'}
            </Type>
          </View>
        </Card>

        {/* Atalhos Rápidos */}
        <Type variant="bodySmall" weight="bold" color="text-ink-500" className="mb-2">
          ACESSO RÁPIDO
        </Type>
        <Card className="mb-4 p-0 overflow-hidden rounded-3xl" elevated={false}>
          <MenuItem
            icon="card"
            label="Carteirinha Virtual & Telemedicina"
            subtitle="Cartão digital e consulta 24h"
            onPress={() => router.push('/card')}
          />
          <MenuItem
            icon="pill"
            label="Medicamentos & Horários"
            subtitle="Controle diário de doses e lembretes"
            border
            onPress={() => router.push('/medications')}
          />
          <MenuItem
            icon="exams"
            label="Escanear Novo Exame"
            subtitle="Análise com IA em segundos"
            border
            onPress={() => router.push('/exams/scanner')}
          />
          <MenuItem
            icon="document"
            label="Último Laudo Explicado"
            subtitle="Ver interpretação detalhada do exame"
            border
            onPress={() => router.push('/exams/result')}
          />
        </Card>

        {/* Gestão & Configurações */}
        <Type variant="bodySmall" weight="bold" color="text-ink-500" className="mb-2">
          SISTEMA & PREFERÊNCIAS
        </Type>
        <Card className="mb-4 p-0 overflow-hidden rounded-3xl" elevated={false}>
          <MenuItem
            icon="settings"
            label="Configurações & Acessibilidade"
            subtitle="Tema escuro, tamanho da fonte e LGPD"
            onPress={() => router.push('/settings')}
          />
          <MenuItem
            icon="shield"
            label="Privacidade & Consentimentos LGPD"
            subtitle="Gerencie o uso de seus dados de saúde"
            border
            onPress={() => router.push('/(onboarding)/consent')}
          />
          <MenuItem
            icon="logout"
            label="Sair da Conta"
            subtitle="Voltar para a tela de login"
            border
            danger
            onPress={handleLogout}
          />
        </Card>

        <Type variant="caption" color="text-ink-400" className="text-center mt-2">
          UniCare v1.0.0 · Unimed Nacional
        </Type>
      </ScrollView>
    </SafeAreaView>
  );
}
