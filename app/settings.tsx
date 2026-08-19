import React from 'react';
import { View, ScrollView, Pressable, Switch, Alert } from 'react-native';
import Slider from '@react-native-community/slider';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { Type } from '@/src/components/ui/Type';
import { Card } from '@/src/components/ui/Card';
import { Button } from '@/src/components/ui/Button';
import { AppIcon } from '@/src/components/ui/AppIcon';
import { useAppStore } from '@/src/theme/useAppStore';
import { useTheme } from '@/src/contexts/ThemeContext';
import { AGE_PROFILES, AgeGroup } from '@/src/theme/ageProfiles';

/**
 * Tela 14/14 — Configurações & Acessibilidade (Módulo D)
 * Toda alteração reflete INSTANTANEAMENTE no app inteiro (via useAppStore + NativeWind).
 */
export default function SettingsScreen() {
  const router = useRouter();
  const { toggleColorScheme } = useTheme();
  const {
    ageGroup,
    setAgeGroup,
    darkMode,
    toggleDarkMode,
    fontOverride,
    setFontOverride,
    consent,
    setConsent,
  } = useAppStore();

  const handleToggleTheme = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    toggleDarkMode();
    toggleColorScheme();
  };

  return (
    <SafeAreaView className="flex-1 bg-slate-50 dark:bg-backgroundDark">
      <View className="flex-row items-center px-6 pt-3 pb-2">
        <Pressable onPress={() => router.back()} className="mr-3 p-1">
          <AppIcon name="arrow-back" size={24} color="#005C40" />
        </Pressable>
        <Type variant="h2" weight="bold">Configurações</Type>
      </View>

      <ScrollView contentContainerClassName="px-6 pt-2 pb-12" showsVerticalScrollIndicator={false}>
        <SectionTitle label="Acessibilidade e Aparência" />
        <Card className="mb-4 rounded-3xl" elevated={false}>
          <Row label="Tema escuro">
            <Switch
              value={darkMode}
              onValueChange={handleToggleTheme}
              trackColor={{ true: '#00995D', false: '#E4E8EB' }}
            />
          </Row>

          <View className="py-3 border-t border-slate-100 dark:border-slate-800">
            <Type variant="bodySmall" weight="bold" className="mb-2">
              Tamanho da fonte (ajuste fino)
            </Type>
            <Slider
              minimumValue={0.85}
              maximumValue={1.4}
              value={fontOverride ?? AGE_PROFILES[ageGroup].fontScale}
              onValueChange={(val) => setFontOverride(val)}
              minimumTrackTintColor="#00995D"
              maximumTrackTintColor="#E4E8EB"
            />
            <Type variant="body" className="text-center mt-1">
              Prévia do tamanho do texto no app
            </Type>
          </View>

          <View className="py-3 border-t border-slate-100 dark:border-slate-800">
            <Type variant="bodySmall" weight="bold" className="mb-2">
              Estilo de visualização (densidade)
            </Type>
            <View className="flex-row gap-2">
              {(Object.keys(AGE_PROFILES) as AgeGroup[]).map((g) => (
                <Pressable
                  key={g}
                  onPress={() => {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                    setAgeGroup(g);
                  }}
                  className={`flex-1 py-2.5 rounded-xl items-center ${
                    ageGroup === g
                      ? 'bg-ink-900 dark:bg-white'
                      : 'bg-slate-100 dark:bg-slate-800'
                  }`}
                >
                  <Type
                    variant="caption"
                    weight="bold"
                    color={ageGroup === g ? 'text-white dark:text-ink-900' : 'text-ink-500'}
                  >
                    {g === 'compact' ? 'Compacto' : g === 'balanced' ? 'Equilibrado' : 'Ampliado'}
                  </Type>
                </Pressable>
              ))}
            </View>
          </View>

          <Row label="Reduzir animações">
            <Switch
              value={AGE_PROFILES[ageGroup].motion !== 'full'}
              trackColor={{ true: '#00995D', false: '#E4E8EB' }}
              disabled
            />
          </Row>
        </Card>

        <SectionTitle label="Notificações" />
        <Card className="mb-4 rounded-3xl" elevated={false}>
          <Row label="Check-in diário de sintomas">
            <Switch value={true} onValueChange={() => {}} trackColor={{ true: '#00995D', false: '#E4E8EB' }} />
          </Row>
          <Row label="Lembretes de medicação" border>
            <Switch value={true} onValueChange={() => {}} trackColor={{ true: '#00995D', false: '#E4E8EB' }} />
          </Row>
          <Row label="Novidades e avisos Unimed" border>
            <Switch value={false} onValueChange={() => {}} trackColor={{ true: '#00995D', false: '#E4E8EB' }} />
          </Row>
        </Card>

        <SectionTitle label="Privacidade e Dados (LGPD)" />
        <Card className="mb-4 rounded-3xl" elevated={false}>
          <Row label="Processamento de exames por IA">
            <Switch
              value={consent.aiProcessing}
              onValueChange={(v) => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                setConsent({ aiProcessing: v, aiAnalysis: v });
              }}
              trackColor={{ true: '#00995D', false: '#E4E8EB' }}
            />
          </Row>
          <Row label="Receber comunicações e lembretes" border>
            <Switch
              value={consent.communications}
              onValueChange={(v) => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                setConsent({ communications: v });
              }}
              trackColor={{ true: '#00995D', false: '#E4E8EB' }}
            />
          </Row>
          <View className="py-2.5 border-t border-slate-100 dark:border-slate-800 flex-row justify-between items-center">
            <Type variant="bodySmall" color="text-ink-500">Versão dos Termos LGPD</Type>
            <Type variant="caption" weight="bold" color="text-[#00995D] dark:text-[#B1D34B]">
              v{consent.termsVersion} (Conforme Art. 11)
            </Type>
          </View>
          <View className="pt-3 border-t border-slate-100 dark:border-slate-800 gap-2 mt-1">
            <Button
              label="Baixar meus dados (Art. 18 LGPD)"
              variant="secondary"
              onPress={() => {
                Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
                Alert.alert('Dados Exportados', 'Seu arquivo criptografado com os dados clínicos e exames foi enviado para seu e-mail.');
              }}
            />
            <Button
              label="Solicitar exclusão de conta e dados"
              variant="ghost"
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                Alert.alert(
                  'Excluir Conta',
                  'Tem certeza que deseja solicitar a exclusão de todos os seus dados e laudos? Esta ação é irreversível.',
                  [
                    { text: 'Cancelar', style: 'cancel' },
                    {
                      text: 'Excluir',
                      style: 'destructive',
                      onPress: () => router.replace('/(auth)/login'),
                    },
                  ]
                );
              }}
            />
          </View>
        </Card>

        <SectionTitle label="Conta" />
        <Card className="mb-4 rounded-3xl" elevated={false}>
          <MenuRow
            label="Editar dados do perfil"
            onPress={() => router.push('/(onboarding)/anamnesis')}
          />
          <MenuRow
            label="Alterar senha"
            border
            onPress={() => Alert.alert('Alterar Senha', 'Enviamos um link de redefinição de segurança para seu e-mail.')}
          />
          <MenuRow
            label="Sair da conta"
            border
            danger
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
              router.replace('/(auth)/login');
            }}
          />
        </Card>

        <Type variant="caption" color="text-ink-400" className="text-center mt-4">
          UniCare v1.0.0 · Unimed Brasil
        </Type>
      </ScrollView>
    </SafeAreaView>
  );
}

function SectionTitle({ label }: { label: string }) {
  return (
    <Type variant="bodySmall" weight="bold" color="text-ink-500" className="mb-2 mt-3">
      {label.toUpperCase()}
    </Type>
  );
}

function Row({
  label,
  border,
  children,
}: {
  label: string;
  border?: boolean;
  children: React.ReactNode;
}) {
  return (
    <View
      className={`flex-row items-center justify-between py-3 ${
        border ? 'border-t border-slate-100 dark:border-slate-800' : ''
      }`}
    >
      <Type variant="body">{label}</Type>
      {children}
    </View>
  );
}

function MenuRow({
  label,
  border,
  danger,
  onPress,
}: {
  label: string;
  border?: boolean;
  danger?: boolean;
  onPress?: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      className={`flex-row items-center justify-between py-3.5 ${
        border ? 'border-t border-slate-100 dark:border-slate-800' : ''
      }`}
    >
      <Type
        variant="body"
        color={danger ? 'text-danger-500' : 'text-ink-900 dark:text-white'}
        weight={danger ? 'bold' : 'regular'}
      >
        {label}
      </Type>
      <AppIcon name="chevron-right" size={18} color="#94A3B8" />
    </Pressable>
  );
}
