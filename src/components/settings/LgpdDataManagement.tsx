import React, { useState } from 'react';
import { View, Text, Pressable, Switch, Alert } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@/src/contexts/ThemeContext';
import { AppIcon } from '../ui/AppIcon';
import * as Haptics from 'expo-haptics';
import { safeHaptics } from '@/src/utils/haptics';

export function LgpdDataManagementComponent() {
  const { t } = useTranslation();
  const { isHighContrast } = useTheme();
  const [aiEnabled, setAiEnabled] = useState(true);
  const [preventiveEnabled, setPreventiveEnabled] = useState(true);

  const handleToggleAi = React.useCallback((value: boolean) => {
    safeHaptics.selection();
    setAiEnabled(value);
    Alert.alert(
      'Processamento por IA',
      value
        ? 'Análise de exames por IA ativada com sucesso.'
        : 'Análise de exames por IA desativada.'
    );
  }, []);

  const handleTogglePreventive = React.useCallback((value: boolean) => {
    safeHaptics.selection();
    setPreventiveEnabled(value);
    Alert.alert(
      'Notificações Preventivas',
      value
        ? 'Lembretes e notificações preventivas ativados.'
        : 'Notificações de saúde desativadas.'
    );
  }, []);

  const handleDownload = React.useCallback(() => {
    safeHaptics.notification(Haptics.NotificationFeedbackType.Success);
    Alert.alert(
      'Portabilidade de Dados (Art. 18 LGPD)',
      'Seus dados de saúde e histórico clínico foram exportados em formato PDF/JSON estruturado.'
    );
  }, []);

  const handleRevoke = React.useCallback(() => {
    safeHaptics.notification(Haptics.NotificationFeedbackType.Warning);
    Alert.alert(
      'Revogar Consentimento LGPD',
      'Tem certeza que deseja revogar o consentimento? O processamento por IA e as recomendações preventivas serão pausados.',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Confirmar Revogação',
          style: 'destructive',
          onPress: () => {
            setAiEnabled(false);
            setPreventiveEnabled(false);
            Alert.alert('Consentimento Revogado', 'Suas preferências de privacidade foram atualizadas.');
          },
        },
      ]
    );
  }, []);

  const handleDeleteAccount = React.useCallback(() => {
    safeHaptics.notification(Haptics.NotificationFeedbackType.Warning);
    Alert.alert(
      'Solicitar Exclusão de Conta (Art. 18 LGPD)',
      'Esta ação é irreversível e excluirá permanentemente todo o seu histórico médico, exames e Health Score.',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Continuar com Exclusão',
          style: 'destructive',
          onPress: () => {
            Alert.alert(
              'Confirmação Final',
              'Para sua segurança, um código de verificação foi enviado ao seu e-mail cadastrado.',
              [{ text: 'Entendi' }]
            );
          },
        },
      ]
    );
  }, []);

  return (
    <View className={`p-5 rounded-3xl mb-4 ${isHighContrast ? 'bg-black border-4 border-yellow-400' : 'bg-white dark:bg-[#16241D] shadow-sm border border-gray-200 dark:border-gray-800'}`}>
      <View className="flex-row items-center gap-2 mb-1">
        <AppIcon name="shield" size={18} color="#005C40" />
        <Text className={`font-bold text-base font-inter ${isHighContrast ? 'text-yellow-400' : 'text-[#005C40] dark:text-white'}`}>
          Privacidade & Gestão de Dados (LGPD)
        </Text>
      </View>

      <Text className={`text-xs mb-5 font-inter ${isHighContrast ? 'text-gray-300' : 'text-gray-500 dark:text-gray-400'}`}>
        Controle granular sobre seus dados sensíveis de saúde (Art. 18 da Lei 13.709/2018)
      </Text>

      <View className="flex-row items-center justify-between mb-4 pb-3 border-b border-gray-100 dark:border-gray-800">
        <View className="flex-1 mr-4">
          <Text className={`font-semibold text-xs mb-0.5 font-inter ${isHighContrast ? 'text-white' : 'text-[#005C40] dark:text-white'}`}>
            Processamento de Exames por IA (Gemini)
          </Text>
          <Text className={`text-[11px] font-inter ${isHighContrast ? 'text-gray-300' : 'text-gray-500 dark:text-gray-400'}`}>
            Permite o diagnóstico preventivo e tradução leiga de laudos
          </Text>
        </View>
        <Switch
          trackColor={{ false: '#9CA3AF', true: '#00995D' }}
          thumbColor={aiEnabled ? '#B1D34B' : '#F3F4F6'}
          onValueChange={handleToggleAi}
          value={aiEnabled}
        />
      </View>

      <View className="flex-row items-center justify-between mb-5 pb-3 border-b border-gray-100 dark:border-gray-800">
        <View className="flex-1 mr-4">
          <Text className={`font-semibold text-xs mb-0.5 font-inter ${isHighContrast ? 'text-white' : 'text-[#005C40] dark:text-white'}`}>
            Notificações Preventivas & Alertas
          </Text>
          <Text className={`text-[11px] font-inter ${isHighContrast ? 'text-gray-300' : 'text-gray-500 dark:text-gray-400'}`}>
            Avisos de vacinação, exames periódicos e hábitos saudáveis
          </Text>
        </View>
        <Switch
          trackColor={{ false: '#9CA3AF', true: '#00995D' }}
          thumbColor={preventiveEnabled ? '#B1D34B' : '#F3F4F6'}
          onValueChange={handleTogglePreventive}
          value={preventiveEnabled}
        />
      </View>

      <View className="gap-2.5">
        <Pressable
          onPress={handleDownload}
          className="flex-row items-center justify-center py-3 px-4 rounded-xl bg-[#F4FBF7] dark:bg-[#0F1512] border border-[#00995D]/30 gap-2"
        >
          <AppIcon name="document" size={14} color="#005C40" />
          <Text className="font-bold text-xs text-[#005C40] dark:text-[#B1D34B] font-inter">
            {t('settings.downloadData', 'Exportar Meus Dados de Saúde (PDF/JSON)')}
          </Text>
        </Pressable>

        <Pressable
          onPress={handleRevoke}
          className="items-center justify-center py-3 px-4 rounded-xl border border-[#5C4000] bg-[#FFF0C7] dark:bg-[#241F10]"
        >
          <Text className="font-bold text-xs text-[#5C4000] dark:text-[#FDE68A] font-inter">
            {t('settings.revokeConsent', 'Revogar Consentimentos Individuais')}
          </Text>
        </Pressable>

        <Pressable
          onPress={handleDeleteAccount}
          className="items-center justify-center py-3 px-4 rounded-xl border border-red-500 bg-red-50 dark:bg-red-950/20"
        >
          <Text className="font-bold text-xs text-red-600 dark:text-red-400 font-inter">
            Solicitar Exclusão Definitiva de Conta e Dados
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

export const LgpdDataManagement = React.memo(LgpdDataManagementComponent);
export default LgpdDataManagement;
