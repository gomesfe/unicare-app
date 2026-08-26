import React, { useState } from 'react';
import { View, ScrollView, Switch, TouchableOpacity, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeIn } from 'react-native-reanimated';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { safeHaptics } from '@/src/utils/haptics';
import { Type } from '@/src/components/ui/Type';
import { Button } from '@/src/components/ui/Button';
import { Card } from '@/src/components/ui/Card';
import { AppIcon } from '@/src/components/ui/AppIcon';
import { useAppStore } from '@/src/theme/useAppStore';

/**
 * Tela de Consentimento LGPD (Lei 13.709/2018 - Art. 5º, II e Art. 11)
 * Estrutura de 3 consentimentos granulares e independentes com ícones vetoriais.
 */
export default function ConsentScreen() {
  const router = useRouter();
  const consent = useAppStore((s) => s.consent);
  const setConsent = useAppStore((s) => s.setConsent);

  const [termsAccepted, setTermsAccepted] = useState(consent.termsAndPrivacy);
  const [aiAccepted, setAiAccepted] = useState(consent.aiProcessing);
  const [commsAccepted, setCommsAccepted] = useState(consent.communications);

  // Modais de leitura completa
  const [modalType, setModalType] = useState<'terms' | 'privacy' | 'aiExplain' | null>(null);

  const canProceed = termsAccepted && aiAccepted;

  const handleAccept = React.useCallback(() => {
    if (!canProceed) return;
    safeHaptics.impact(Haptics.ImpactFeedbackStyle.Medium);
    setConsent({
      termsAndPrivacy: termsAccepted,
      aiProcessing: aiAccepted,
      communications: commsAccepted,
      aiAnalysis: aiAccepted,
      healthScore: aiAccepted,
      acceptedAt: new Date().toISOString(),
      termsVersion: '2.0.0',
    });
    router.push('/(onboarding)/age-profile');
  }, [canProceed, termsAccepted, aiAccepted, commsAccepted, setConsent, router]);

  const handleTermsToggle = React.useCallback((val: boolean) => {
    safeHaptics.impact();
    setTermsAccepted(val);
  }, []);

  const handleAiToggle = React.useCallback((val: boolean) => {
    safeHaptics.impact();
    setAiAccepted(val);
  }, []);

  const handleCommsToggle = React.useCallback((val: boolean) => {
    safeHaptics.impact();
    setCommsAccepted(val);
  }, []);

  const closeModal = React.useCallback(() => {
    setModalType(null);
  }, []);

  return (
    <SafeAreaView className="flex-1 bg-slate-50 dark:bg-backgroundDark">
      {/* Cabeçalho */}
      <View className="px-6 pt-6 pb-2">
        <View className="flex-row items-center gap-2 mb-1">
          <View className="w-8 h-8 rounded-full bg-[#00995D] items-center justify-center">
            <AppIcon name="shield" size={16} color="#FFFFFF" />
          </View>
          <Type variant="caption" color="text-[#00995D] dark:text-[#B1D34B]" weight="bold">
            CONFORMIDADE & PRIVACIDADE LGPD
          </Type>
        </View>
        <Type variant="h1" weight="bold">Como usamos seus dados de saúde</Type>
        <Type variant="body" color="text-ink-500" className="mt-1.5">
          Dados de saúde são sensíveis (LGPD Art. 5º, II). Por isso, separamos as autorizações para você decidir com total transparência.
        </Type>
      </View>

      <ScrollView
        className="flex-1 px-6 pt-2"
        contentContainerStyle={{ paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Aviso de Limites da IA (Obrigatório e Destacado) */}
        <Card className="mb-4 bg-amber-100/70 dark:bg-amber-900/30 border border-amber-500/30 rounded-2xl" elevated={false}>
          <View className="flex-row items-start gap-2.5">
            <AppIcon name="warning" size={20} color="#D97706" />
            <View className="flex-1">
              <Type variant="bodySmall" weight="bold" color="text-amber-700 dark:text-amber-300" className="mb-0.5">
                Aviso Importante sobre os Limites da IA
              </Type>
              <Type variant="caption" color="text-amber-700 dark:text-amber-300/90" style={{ lineHeight: 17 }}>
                As análises geradas por IA têm caráter informativo e de apoio. Elas não constituem diagnóstico médico e não substituem a avaliação de um profissional de saúde. Em caso de dúvida ou sintoma preocupante, procure atendimento médico.
              </Type>
            </View>
          </View>
        </Card>

        {/* Consentimento 1 — Termos de Uso e Política de Privacidade */}
        <Card className="mb-4 rounded-2xl" elevated={false}>
          <View className="flex-row items-start justify-between">
            <View className="flex-1 pr-3">
              <View className="flex-row items-center flex-wrap gap-2 mb-1.5">
                <Type weight="bold">Termos de Uso e Privacidade</Type>
                <View className="bg-danger-100 dark:bg-danger-900/40 px-2 py-0.5 rounded-full">
                  <Type variant="caption" color="text-danger-500" weight="bold">Obrigatório</Type>
                </View>
              </View>
              <Type variant="bodySmall" color="text-ink-700 dark:text-ink-300">
                Li e aceito os Termos de Uso e a Política de Privacidade do UniCare.
              </Type>
              <View className="flex-row flex-wrap gap-4 mt-3">
                <TouchableOpacity activeOpacity={0.7} onPress={() => setModalType('terms')}>
                  <Type variant="caption" color="text-[#00995D] dark:text-[#B1D34B]" weight="bold">
                    Ver termos completos →
                  </Type>
                </TouchableOpacity>
                <TouchableOpacity activeOpacity={0.7} onPress={() => setModalType('privacy')}>
                  <Type variant="caption" color="text-[#00995D] dark:text-[#B1D34B]" weight="bold">
                    Ver política de privacidade →
                  </Type>
                </TouchableOpacity>
              </View>
            </View>
            <View className="pt-0.5 items-end justify-start" style={{ width: 52 }}>
              <Switch
                value={termsAccepted}
                onValueChange={handleTermsToggle}
                trackColor={{ true: '#00995D', false: '#E2E8F0' }}
                thumbColor="#FFFFFF"
              />
            </View>
          </View>
        </Card>

        {/* Consentimento 2 — Processamento de Exames por IA */}
        <Card className="mb-4 rounded-2xl" elevated={false}>
          <View className="flex-row items-start justify-between">
            <View className="flex-1 pr-3">
              <View className="flex-row items-center flex-wrap gap-2 mb-1.5">
                <Type weight="bold">Processamento de Exames por IA</Type>
                <View className="bg-danger-100 dark:bg-danger-900/40 px-2 py-0.5 rounded-full">
                  <Type variant="caption" color="text-danger-500" weight="bold">Obrigatório</Type>
                </View>
              </View>
              <Type variant="bodySmall" color="text-ink-700 dark:text-ink-300">
                Autorizo o processamento dos meus exames por Inteligência Artificial para fins de análise, monitoramento e recomendações de saúde.
              </Type>

              {/* 3 Pontos de Transparência */}
              <View className="bg-slate-100 dark:bg-slate-800 p-3 rounded-xl mt-3 gap-1.5 border border-slate-200 dark:border-slate-700">
                <Type variant="caption" color="text-ink-700 dark:text-ink-300">
                  • <Type variant="caption" weight="bold">Apoio Informativo:</Type> A IA não substitui avaliação médica profissional.
                </Type>
                <Type variant="caption" color="text-ink-700 dark:text-ink-300">
                  • <Type variant="caption" weight="bold">Dado Sensível Protegido:</Type> Seus exames são armazenados com criptografia de ponta a ponta.
                </Type>
                <Type variant="caption" color="text-ink-700 dark:text-ink-300">
                  • <Type variant="caption" weight="bold">Revogável:</Type> Você pode revogar esta autorização quando quiser nas configurações.
                </Type>
              </View>

              <TouchableOpacity activeOpacity={0.7} onPress={() => setModalType('aiExplain')} className="mt-2.5">
                <Type variant="caption" color="text-[#00995D] dark:text-[#B1D34B]" weight="bold">
                  O que isso significa? (Linguagem simples) →
                </Type>
              </TouchableOpacity>
            </View>
            <View className="pt-0.5 items-end justify-start" style={{ width: 52 }}>
              <Switch
                value={aiAccepted}
                onValueChange={handleAiToggle}
                trackColor={{ true: '#00995D', false: '#E2E8F0' }}
                thumbColor="#FFFFFF"
              />
            </View>
          </View>
        </Card>

        {/* Consentimento 3 — Comunicações e Notificações (Opcional) */}
        <Card className="mb-4 rounded-2xl" elevated={false}>
          <View className="flex-row items-start justify-between">
            <View className="flex-1 pr-3">
              <View className="flex-row items-center flex-wrap gap-2 mb-1.5">
                <Type weight="bold">Comunicações e Lembretes</Type>
                <View className="bg-slate-200 dark:bg-slate-700 px-2 py-0.5 rounded-full">
                  <Type variant="caption" color="text-ink-600 dark:text-ink-300" weight="medium">Opcional</Type>
                </View>
              </View>
              <Type variant="bodySmall" color="text-ink-500">
                Aceito receber notificações, lembretes de exames/medicações e novidades sobre minha saúde (ajustável a qualquer momento em Configurações).
              </Type>
            </View>
            <View className="pt-0.5 items-end justify-start" style={{ width: 52 }}>
              <Switch
                value={commsAccepted}
                onValueChange={handleCommsToggle}
                trackColor={{ true: '#00995D', false: '#E2E8F0' }}
                thumbColor="#FFFFFF"
              />
            </View>
          </View>
        </Card>

        {/* Direitos do Titular LGPD Art. 18 */}
        <Card delay={0} className="mb-2 bg-slate-100 dark:bg-slate-800 rounded-2xl" elevated={false}>
          <Type variant="caption" weight="bold" color="text-ink-700 dark:text-ink-300" className="mb-1">
            SEUS DIREITOS GARANTIDOS (ART. 18 DA LGPD)
          </Type>
          <Type variant="caption" color="text-ink-500">
            Você pode acessar, corrigir, exportar ou solicitar a exclusão definitiva de seus dados a qualquer momento no menu de Configurações. Canal DPO: dpo@unicare.com.br
          </Type>
        </Card>
      </ScrollView>

      {/* Botões Inferiores */}
      <View className="px-6 pt-3 pb-6 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-backgroundDark">
        {!canProceed && (
          <Animated.View entering={FadeIn}>
            <Type variant="caption" color="text-danger-500" className="text-center mb-2 font-medium">
              Marque os consentimentos obrigatórios (Termos e IA) para continuar
            </Type>
          </Animated.View>
        )}
        <Button
          label="Aceitar e Continuar"
          onPress={handleAccept}
          disabled={!canProceed}
        />
      </View>

      {/* Modais de Conteúdo Completo */}
      <Modal visible={modalType !== null} animationType="slide" transparent>
        <View className="flex-1 justify-end bg-black/50">
          <View className="bg-white dark:bg-cardDark rounded-t-3xl p-6 max-h-[85%]">
            <View className="flex-row justify-between items-center mb-4">
              <Type variant="h2" weight="bold">
                {modalType === 'terms' && 'Termos de Uso'}
                {modalType === 'privacy' && 'Política de Privacidade'}
                {modalType === 'aiExplain' && 'Como a IA usa seus dados'}
              </Type>
              <TouchableOpacity activeOpacity={0.7} onPress={() => setModalType(null)} className="p-1">
                <AppIcon name="close" size={22} color="#64748B" />
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} className="mb-4">
              {modalType === 'terms' && (
                <View className="gap-3">
                  <Type variant="bodySmall">
                    1. <Type variant="bodySmall" weight="bold">Objeto:</Type> O UniCare é uma plataforma de gestão e apoio à saúde da Unimed que processa resultados de exames através de inteligência artificial.
                  </Type>
                  <Type variant="bodySmall">
                    2. <Type variant="bodySmall" weight="bold">Caráter Não Diagnóstico:</Type> A plataforma não emite diagnósticos médicos conclusivos, prescrições de medicamentos ou tratamentos invasivos sem supervisão médica.
                  </Type>
                  <Type variant="bodySmall">
                    3. <Type variant="bodySmall" weight="bold">Responsabilidade:</Type> As decisões clínicas devem ser sempre validadas com médicos credenciados disponíveis na telemedicina ou presencialmente.
                  </Type>
                </View>
              )}

              {modalType === 'privacy' && (
                <View className="gap-3">
                  <Type variant="bodySmall">
                    1. <Type variant="bodySmall" weight="bold">Controlador:</Type> Unimed do Brasil / UniCare Soluções em Saúde Digital. DPO: dpo@unicare.com.br.
                  </Type>
                  <Type variant="bodySmall">
                    2. <Type variant="bodySmall" weight="bold">Dados Coletados:</Type> Cadastrais (nome, CPF, idade, sexo biológico), laudos médicos e respostas de anamnese.
                  </Type>
                  <Type variant="bodySmall">
                    3. <Type variant="bodySmall" weight="bold">Segurança e Criptografia:</Type> Seus dados são cifrados em trânsito (TLS 1.3) e em repouso (AES-256).
                  </Type>
                  <Type variant="bodySmall">
                    4. <Type variant="bodySmall" weight="bold">Seus Direitos:</Type> Portabilidade, correção, revogação e exclusão garantidos via painel do app.
                  </Type>
                </View>
              )}

              {modalType === 'aiExplain' && (
                <View className="gap-3">
                  <Type variant="bodySmall">
                    • <Type variant="bodySmall" weight="bold">O que a IA faz:</Type> Ela lê os valores numéricos e termos médicos dos seus exames (ex: hemograma, glicemia) e traduz o laudo para uma linguagem fácil de entender.
                  </Type>
                  <Type variant="bodySmall">
                    • <Type variant="bodySmall" weight="bold">O que a IA NÃO faz:</Type> Ela não prescreve remédios nem substitui uma consulta com seu médico.
                  </Type>
                  <Type variant="bodySmall">
                    • <Type variant="bodySmall" weight="bold">Privacidade:</Type> Seus dados de saúde nunca são vendidos ou compartilhados com terceiros para fins comerciais.
                  </Type>
                </View>
              )}
            </ScrollView>

            <Button label="Entendi e Fechar" onPress={closeModal} />
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
