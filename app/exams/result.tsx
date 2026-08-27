import React, { useState, useCallback, memo } from 'react';
import { View, ScrollView, Pressable, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { safeHaptics } from '@/src/utils/haptics';
import { Type } from '@/src/components/ui/Type';
import { Card } from '@/src/components/ui/Card';
import { Button } from '@/src/components/ui/Button';
import { AppIcon, IconName } from '@/src/components/ui/AppIcon';
import { Header } from '@/src/components/ui/Header';
import { Badge, BadgeTone } from '@/src/components/ui/Badge';

type Status = 'normal' | 'attention' | 'altered';

interface Marker {
  name: string;
  value: string;
  reference: string;
  status: Status;
  explanation: string;
}

const MARKERS: Marker[] = [
  {
    name: 'Glicose em Jejum',
    value: '98 mg/dL',
    reference: '70–99 mg/dL',
    status: 'normal',
    explanation: 'Seu nível de glicose está dentro da faixa de referência saudável para jejum.',
  },
  {
    name: 'Colesterol Total',
    value: '215 mg/dL',
    reference: '< 200 mg/dL',
    status: 'attention',
    explanation: 'Este resultado pode indicar valores levemente acima da faixa desejável. Ajustes nos hábitos alimentares costumam auxiliar.',
  },
  {
    name: 'HDL (Colesterol Bom)',
    value: '42 mg/dL',
    reference: '> 40 mg/dL',
    status: 'normal',
    explanation: 'Seu nível de colesterol protetor está dentro do padrão recomendado.',
  },
  {
    name: 'Triglicerídeos',
    value: '210 mg/dL',
    reference: '< 150 mg/dL',
    status: 'altered',
    explanation: 'Este valor está acima da faixa de referência. Recomendamos conversar com seu médico para orientações individualizadas.',
  },
  {
    name: 'Hemoglobina',
    value: '13.8 g/dL',
    reference: '12–16 g/dL',
    status: 'normal',
    explanation: 'Valor adequado dentro da normalidade para seu perfil.',
  },
];

const STATUS_CONFIG: Record<Status, { tone: BadgeTone; iconColor: string; icon: IconName; label: string }> = {
  normal: { tone: 'success', iconColor: '#059669', icon: 'check', label: 'Normal' },
  attention: { tone: 'warning', iconColor: '#D97706', icon: 'warning', label: 'Atenção' },
  altered: { tone: 'danger', iconColor: '#DC2626', icon: 'close', label: 'Alterado' },
};

const BiomarkerCardItem = memo(({
  marker,
  isExpanded,
  onToggle,
}: {
  marker: Marker;
  isExpanded: boolean;
  onToggle: (name: string) => void;
}) => {
  const cfg = STATUS_CONFIG[marker.status];
  return (
    <Card className="p-0 overflow-hidden rounded-2xl" elevated={false}>
      <Pressable
        onPress={() => onToggle(marker.name)}
        className="p-4 flex-row items-center justify-between active:bg-slate-100 dark:active:bg-slate-800"
      >
        <View className="flex-1 pr-3">
          <Type weight="bold">{marker.name}</Type>
          <View className="flex-row items-center gap-2 mt-1">
            <Type variant="bodySmall" weight="bold">{marker.value}</Type>
            <Type variant="caption" color="text-ink-400">
              Ref: {marker.reference}
            </Type>
          </View>
        </View>

        <Badge
          label={cfg.label}
          tone={cfg.tone}
          size="sm"
          icon={<AppIcon name={cfg.icon} size={13} color={cfg.iconColor} />}
        />
      </Pressable>

      {isExpanded && (
        <View className="px-4 pb-4 pt-1 bg-slate-50 dark:bg-cardDark border-t border-slate-100 dark:border-borderDark">
          <Type variant="bodySmall" color="text-ink-600 dark:text-ink-300">
            {marker.explanation}
          </Type>
        </View>
      )}
    </Card>
  );
});

BiomarkerCardItem.displayName = 'BiomarkerCardItem';

/**
 * Tela 10/14 — Resultado da Análise da IA (Módulo C: IA, Exames & Check-ins)
 * Otimizada com subcomponentes memoizados e handlers desacoplados.
 */
export default function ExamResultScreen() {
  const router = useRouter();
  const [expanded, setExpanded] = useState<string | null>(null);
  const hasCritical = MARKERS.some((m) => m.status === 'altered');

  const toggleExpand = useCallback((name: string) => {
    safeHaptics.impact();
    setExpanded((curr) => (curr === name ? null : name));
  }, []);

  const handleShare = useCallback(() => {
    safeHaptics.notification(Haptics.NotificationFeedbackType.Success);
    Alert.alert('Compartilhar Laudo', 'Link seguro com validade de 24h gerado para envio ao seu médico.');
  }, []);

  const handleTelemed = useCallback(() => {
    router.push('/card');
  }, [router]);

  return (
    <SafeAreaView className="flex-1 bg-slate-50 dark:bg-backgroundDark">
      <Header title="Laudo Descomplicado" onBack={() => router.replace('/(tabs)/home')} />

      <ScrollView contentContainerClassName="px-6 pt-2 pb-12" showsVerticalScrollIndicator={false}>
        <Type variant="caption" color="text-ink-400">Hemograma + Perfil Lipídico</Type>
        <Type variant="h1" weight="bold" className="mb-3">Seu resultado traduzido</Type>

        {/* Aviso de Limites da IA (Guia de Conformidade) */}
        <Card
          className="mb-4 bg-amber-100/70 dark:bg-amber-900/30 border border-amber-500/30 rounded-2xl"
          elevated={false}
        >
          <View className="flex-row items-start gap-2.5">
            <AppIcon name="info" size={20} color="#D97706" />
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

        {/* Resumo da Análise */}
        <Card delay={0} className="mb-4 rounded-2xl">
          <Type variant="body" color="text-ink-700 dark:text-ink-300">
            No geral, seus resultados mostram bons indicadores. Identificamos um ponto de atenção nos triglicerídeos, que pode responder favoravelmente a ajustes na rotina e acompanhamento com nutricionista.
          </Type>
        </Card>

        {hasCritical && (
          <Card delay={0} className="mb-4 bg-danger-100 dark:bg-danger-900/30 border border-danger-500/20 rounded-2xl" elevated={false}>
            <View className="flex-row items-center gap-2.5">
              <AppIcon name="warning" size={20} color="#DC2626" />
              <View className="flex-1">
                <Type variant="bodySmall" weight="bold" color="text-danger-700 dark:text-danger-300">
                  Atenção recomendada
                </Type>
                <Type variant="caption" color="text-danger-600 dark:text-danger-300/80">
                  Mostre este laudo para seu médico ou consulte a telemedicina Unimed 24h.
                </Type>
              </View>
            </View>
          </Card>
        )}

        {/* Tabela Estruturada de Biomarcadores */}
        <Type variant="h3" weight="bold" className="mb-3">Biomarcadores Analisados</Type>

        <View className="gap-3 mb-6">
          {MARKERS.map((m) => (
            <BiomarkerCardItem
              key={m.name}
              marker={m}
              isExpanded={expanded === m.name}
              onToggle={toggleExpand}
            />
          ))}
        </View>

        {/* Ações Rápidas */}
        <View className="gap-3">
          <Button
            label="Falar com Médico na Telemedicina 24h"
            onPress={handleTelemed}
          />
          <Button
            label="Compartilhar Laudo com Especialista"
            variant="secondary"
            onPress={handleShare}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
