import React, { useState, useMemo } from 'react';
import { View, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Svg, Polyline, Circle, Line, Defs, LinearGradient as SvgGradient, Stop } from 'react-native-svg';
import { useRouter } from 'expo-router';
import { safeHaptics } from '@/src/utils/haptics';
import { Type } from '@/src/components/ui/Type';
import { Card } from '@/src/components/ui/Card';
import { Button } from '@/src/components/ui/Button';
import { AppIcon } from '@/src/components/ui/AppIcon';

const PERIODS = ['7 dias', '30 dias', '6 meses', '1 ano'];

const HISTORY_MAP: Record<string, number[]> = {
  '7 dias': [72, 74, 73, 76, 79, 80, 82],
  '30 dias': [64, 68, 66, 71, 75, 78, 82],
  '6 meses': [58, 62, 65, 70, 74, 78, 82],
  '1 ano': [52, 58, 64, 69, 73, 77, 82],
};

const FACTORS_POSITIVE = [
  { label: 'Qualidade do Sono (7h20m)', impact: '+12 pts', desc: 'Rotina consistente nos últimos 7 dias' },
  { label: 'Atividade física moderada', impact: '+8 pts', desc: '3 caminhadas de 30min completadas' },
  { label: 'Hidratação diária (2L)', impact: '+5 pts', desc: 'Meta de água atingida 5 dias seguidos' },
];

const FACTORS_ATTENTION = [
  { label: 'Triglicerídeos acima da referência', impact: '−6 pts', desc: 'Identificado no último laudo de exame' },
  { label: 'Consumo de sódio elevado', impact: '−4 pts', desc: 'Registrado nos check-ins de alimentação' },
];

/**
 * Tela 7/14 — Detalhamento do Health Score (Módulo B)
 * Design moderno iOS com gráfico dinâmico SVG e fundo neutro limpo.
 */
export default function HealthScoreScreen() {
  const router = useRouter();
  const [period, setPeriod] = useState('7 dias');

  const currentData = useMemo(() => {
    return HISTORY_MAP[period] || HISTORY_MAP['7 dias'];
  }, [period]);

  const averageScore = useMemo(() => {
    if (!currentData || currentData.length === 0) return 82;
    return Math.round(currentData.reduce((a, b) => a + b, 0) / currentData.length);
  }, [currentData]);

  const handlePeriodChange = (p: string) => {
    safeHaptics.impact();
    setPeriod(p);
  };

  return (
    <SafeAreaView className="flex-1 bg-slate-50 dark:bg-backgroundDark">
      <View className="flex-row items-center justify-between px-6 pt-3 pb-2">
        <View className="flex-row items-center">
          <Pressable onPress={() => router.back()} className="mr-3 p-1">
            <AppIcon name="arrow-back" size={24} color="#005C40" />
          </Pressable>
          <Type variant="h3" weight="bold">Seu Health Score</Type>
        </View>
        <View className="bg-slate-200/80 dark:bg-slate-800 px-3 py-1 rounded-full border border-slate-300 dark:border-slate-700">
          <Type variant="caption" color="text-[#00995D] dark:text-[#B1D34B]" weight="bold">
            Grau A · Excelente
          </Type>
        </View>
      </View>

      <ScrollView contentContainerClassName="px-6 pt-3 pb-28" showsVerticalScrollIndicator={false}>
        {/* Card Principal de Pontuação */}
        <Card delay={0} className="items-center py-6 mb-4 rounded-3xl">
          <Type variant="caption" color="text-ink-500" weight="bold">PONTUAÇÃO ATUAL</Type>
          <View className="flex-row items-end gap-1.5 my-1">
            <Type variant="display" weight="bold" color="text-[#00995D] dark:text-[#B1D34B]">
              82
            </Type>
            <Type variant="h3" color="text-ink-400" className="mb-2">/100</Type>
          </View>
          <View className="bg-[#00995D]/10 dark:bg-[#00995D]/20 px-3.5 py-1 rounded-full border border-[#00995D]/20 flex-row items-center gap-1.5">
            <AppIcon name="trend-up" size={14} color="#00995D" />
            <Type variant="bodySmall" color="text-[#00995D] dark:text-[#B1D34B]" weight="bold">
              4% de evolução no período
            </Type>
          </View>
        </Card>

        {/* Seletor Segmentado de Período estilo iOS */}
        <View className="flex-row bg-slate-200/70 dark:bg-cardDark rounded-2xl p-1 mb-4 border border-slate-300/40 dark:border-slate-800">
          {PERIODS.map((p) => (
            <Pressable
              key={p}
              onPress={() => handlePeriodChange(p)}
              className={`flex-1 py-2.5 rounded-xl items-center justify-center ${
                period === p
                  ? 'bg-white dark:bg-slate-800 shadow-sm'
                  : 'bg-transparent'
              }`}
            >
              <Type
                variant="caption"
                weight={period === p ? 'bold' : 'medium'}
                color={period === p ? 'text-ink-900 dark:text-white' : 'text-ink-500'}
              >
                {p}
              </Type>
            </Pressable>
          ))}
        </View>

        {/* Gráfico de Linha em SVG */}
        <Card delay={0} className="mb-5 rounded-3xl p-4">
          <View className="flex-row justify-between items-center mb-3">
            <Type variant="caption" weight="bold" color="text-ink-500">EVOLUÇÃO DO SCORE</Type>
            <Type variant="caption" color="text-brand-600 dark:text-brand-300" weight="semibold">
              Média: {averageScore} pts
            </Type>
          </View>
          <LineChart data={currentData} />
        </Card>

        {/* Fatores Positivos e de Atenção */}
        <Type variant="h3" weight="bold" className="mb-3">Fatores que impactam seu score</Type>

        <Card delay={0} className="mb-3 rounded-3xl" elevated={false}>
          <View className="flex-row items-center gap-2 mb-2">
            <AppIcon name="check" size={16} color="#00995D" />
            <Type variant="bodySmall" weight="bold" color="text-[#00995D] dark:text-[#B1D34B]">
              Fatores Positivos (+25 pts)
            </Type>
          </View>
          {FACTORS_POSITIVE.map((f, i) => (
            <View
              key={f.label}
              className={`py-3 ${i > 0 ? 'border-t border-slate-100 dark:border-slate-800' : ''}`}
            >
              <View className="flex-row justify-between items-center mb-0.5">
                <Type variant="bodySmall" weight="semibold">{f.label}</Type>
                <Type variant="bodySmall" weight="bold" color="text-[#00995D] dark:text-[#B1D34B]">
                  {f.impact}
                </Type>
              </View>
              <Type variant="caption" color="text-ink-400">{f.desc}</Type>
            </View>
          ))}
        </Card>

        <Card delay={0} className="mb-5 rounded-3xl" elevated={false}>
          <View className="flex-row items-center gap-2 mb-2">
            <AppIcon name="warning" size={16} color="#EF4444" />
            <Type variant="bodySmall" weight="bold" color="text-danger-500">
              Pontos de Atenção (−10 pts)
            </Type>
          </View>
          {FACTORS_ATTENTION.map((f, i) => (
            <View
              key={f.label}
              className={`py-3 ${i > 0 ? 'border-t border-slate-100 dark:border-slate-800' : ''}`}
            >
              <View className="flex-row justify-between items-center mb-0.5">
                <Type variant="bodySmall" weight="semibold">{f.label}</Type>
                <Type variant="bodySmall" weight="bold" color="text-danger-500">
                  {f.impact}
                </Type>
              </View>
              <Type variant="caption" color="text-ink-400">{f.desc}</Type>
            </View>
          ))}
        </Card>

        {/* Metas da Semana */}
        <Type variant="h3" weight="bold" className="mb-3">Metas da semana</Type>
        <Card delay={0} className="mb-3 rounded-3xl">
          <View className="flex-row justify-between mb-2">
            <Type variant="bodySmall" weight="bold">Dormir 7h+ por noite</Type>
            <Type variant="caption" color="text-brand-600 dark:text-brand-300" weight="bold">5 de 7 dias</Type>
          </View>
          <View className="h-2.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
            <View className="h-full bg-[#00995D] rounded-full" style={{ width: '71%' }} />
          </View>
        </Card>

        <View className="mt-3">
          <Button
            label="Ver Plano de Ação Personalizado"
            onPress={() => router.push('/action-plan')}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function LineChart({ data }: { data: number[] }) {
  const W = 320, H = 130, PAD = 16;
  const safeData = data && data.length > 0 ? data : [70, 75, 80];
  const min = Math.min(...safeData) - 4;
  const max = Math.max(...safeData) + 4;
  const range = max - min || 1;
  const divisor = Math.max(1, safeData.length - 1);

  const points = useMemo(() => {
    return safeData.map((v, i) => {
      const x = PAD + (i / divisor) * (W - PAD * 2);
      const y = H - PAD - ((v - min) / range) * (H - PAD * 2);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    });
  }, [safeData, divisor, min, range]);

  const pointsString = useMemo(() => points.join(' '), [points]);

  return (
    <Svg width="100%" height={H} viewBox={`0 0 ${W} ${H}`}>
      <Defs>
        <SvgGradient id="scoreGradLine" x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0%" stopColor="#00995D" stopOpacity="0.85" />
          <Stop offset="100%" stopColor="#B1D34B" stopOpacity="1" />
        </SvgGradient>
      </Defs>
      <Line x1={PAD} y1={H - PAD} x2={W - PAD} y2={H - PAD} stroke="#E2E8F0" strokeWidth={1} strokeDasharray="4,4" />
      <Polyline
        points={pointsString}
        fill="none"
        stroke="url(#scoreGradLine)"
        strokeWidth={3.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {points.map((p, i) => {
        const [x, y] = p.split(',').map(Number);
        const isLast = i === points.length - 1;
        return (
          <Circle
            key={`pt-${i}-${x}-${y}`}
            cx={x}
            cy={y}
            r={isLast ? 6 : 4}
            fill={isLast ? '#00995D' : '#007A4B'}
            stroke="#FFFFFF"
            strokeWidth={2}
          />
        );
      })}
    </Svg>
  );
}
