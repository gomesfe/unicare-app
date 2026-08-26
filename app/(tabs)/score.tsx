import React, { useState, useMemo, useCallback, memo } from 'react';
import { View, ScrollView, Pressable, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Path, Circle, Line, Defs, LinearGradient as SvgGradient, Stop } from 'react-native-svg';
import { useRouter } from 'expo-router';
import { safeHaptics } from '@/src/utils/haptics';
import { Type } from '@/src/components/ui/Type';
import { Card } from '@/src/components/ui/Card';
import { Button } from '@/src/components/ui/Button';
import { AppIcon } from '@/src/components/ui/AppIcon';

const PERIODS = ['7 dias', '30 dias', '6 meses', '1 ano'] as const;
type PeriodKey = typeof PERIODS[number];

interface PeriodDataConfig {
  scores: number[];
  labels: string[];
  evolution: string;
}

const PERIOD_MAP: Record<PeriodKey, PeriodDataConfig> = {
  '7 dias': {
    scores: [72, 74, 73, 76, 79, 80, 82],
    labels: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'],
    evolution: '4% de evolução nos últimos 7 dias',
  },
  '30 dias': {
    scores: [64, 68, 66, 71, 75, 78, 82],
    labels: ['Sem 1', 'Sem 2', 'Sem 3', 'Sem 4'],
    evolution: '14% de evolução no último mês',
  },
  '6 meses': {
    scores: [58, 62, 65, 70, 74, 78, 82],
    labels: ['Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago'],
    evolution: '22% de evolução no semestre',
  },
  '1 ano': {
    scores: [52, 58, 64, 69, 73, 77, 82],
    labels: ['2025', 'T2', 'T3', 'T4', '2026', 'Atual'],
    evolution: '30% de evolução no último ano',
  },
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

interface TabButtonProps {
  label: string;
  isActive: boolean;
  onPress: (label: string) => void;
}

const PeriodTabButton = memo(({ label, isActive, onPress }: TabButtonProps) => {
  return (
    <Pressable
      onPress={() => onPress(label)}
      className={`flex-1 py-2.5 rounded-xl items-center justify-center active:opacity-75 ${
        isActive ? 'bg-white dark:bg-slate-800 shadow-sm' : 'bg-transparent'
      }`}
    >
      <Text
        className={`text-xs font-semibold ${
          isActive ? 'text-ink-900 dark:text-white font-bold' : 'text-slate-500 dark:text-slate-400'
        }`}
      >
        {label}
      </Text>
    </Pressable>
  );
});

PeriodTabButton.displayName = 'PeriodTabButton';

interface FactorProps {
  label: string;
  impact: string;
  desc: string;
  isPositive?: boolean;
  isFirst?: boolean;
}

const FactorItem = memo(({ label, impact, desc, isPositive, isFirst }: FactorProps) => (
  <View className={`py-3 ${!isFirst ? 'border-t border-slate-100 dark:border-slate-800' : ''}`}>
    <View className="flex-row justify-between items-center mb-0.5">
      <Type variant="bodySmall" weight="semibold">{label}</Type>
      <Type
        variant="bodySmall"
        weight="bold"
        color={isPositive ? 'text-[#00995D] dark:text-[#B1D34B]' : 'text-danger-500'}
      >
        {impact}
      </Type>
    </View>
    <Type variant="caption" color="text-ink-400">{desc}</Type>
  </View>
));

FactorItem.displayName = 'FactorItem';

/**
 * ScoreLineChart — Ultra-rápido, livre de SvgText e sem recriação de nó SVG
 */
const ScoreLineChart = memo(({ data, labels }: { data: number[]; labels: string[] }) => {
  const W = 320;
  const H = 120;
  const PAD_X = 18;
  const PAD_TOP = 14;
  const PAD_BOTTOM = 14;

  const chartData = useMemo(() => {
    const safeData = Array.isArray(data) && data.length > 0 ? data : [70, 75, 80];
    const minVal = Math.min(...safeData);
    const maxVal = Math.max(...safeData);
    const min = Math.max(0, minVal - 6);
    const max = Math.min(100, maxVal + 6);
    const range = max > min ? max - min : 1;
    const len = safeData.length;
    const divisor = len > 1 ? len - 1 : 1;

    const points = safeData.map((val, i) => {
      const x = PAD_X + (i / divisor) * (W - PAD_X * 2);
      const y = PAD_TOP + (1 - (val - min) / range) * (H - PAD_TOP - PAD_BOTTOM);
      const safeX = Number.isFinite(x) ? Number(x.toFixed(1)) : PAD_X;
      const safeY = Number.isFinite(y) ? Number(y.toFixed(1)) : H / 2;
      return { val, x: safeX, y: safeY };
    });

    let linePath = '';
    points.forEach((pt, index) => {
      if (index === 0) {
        linePath += `M ${pt.x} ${pt.y}`;
      } else {
        const prev = points[index - 1];
        const midX = (prev.x + pt.x) / 2;
        linePath += ` C ${midX} ${prev.y}, ${midX} ${pt.y}, ${pt.x} ${pt.y}`;
      }
    });

    const bottomY = H - PAD_BOTTOM;
    const firstX = points[0]?.x ?? PAD_X;
    const lastX = points[points.length - 1]?.x ?? W - PAD_X;
    const areaPath = linePath ? `${linePath} L ${lastX} ${bottomY} L ${firstX} ${bottomY} Z` : '';

    return { points, linePath, areaPath, bottomY };
  }, [data]);

  return (
    <View className="w-full">
      <Svg width="100%" height={H} viewBox={`0 0 ${W} ${H}`}>
        <Defs>
          <SvgGradient id="unicareLineGrad" x1="0" y1="0" x2="1" y2="0">
            <Stop offset="0%" stopColor="#00995D" stopOpacity="0.9" />
            <Stop offset="100%" stopColor="#B1D34B" stopOpacity="1" />
          </SvgGradient>
          <SvgGradient id="unicareAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0%" stopColor="#00995D" stopOpacity="0.25" />
            <Stop offset="100%" stopColor="#00995D" stopOpacity="0.0" />
          </SvgGradient>
        </Defs>

        {/* Linha de Base Tracejada */}
        <Line
          x1={PAD_X}
          y1={chartData.bottomY}
          x2={W - PAD_X}
          y2={chartData.bottomY}
          stroke="#E2E8F0"
          strokeWidth={1}
          strokeDasharray="4,4"
        />

        {/* Área Preenchida com Gradiente */}
        {chartData.areaPath !== '' && (
          <Path d={chartData.areaPath} fill="url(#unicareAreaGrad)" />
        )}

        {/* Linha da Curva de Saúde */}
        {chartData.linePath !== '' && (
          <Path
            d={chartData.linePath}
            fill="none"
            stroke="url(#unicareLineGrad)"
            strokeWidth={3.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}

        {/* Pontos Interativos */}
        {chartData.points.map((p, i) => {
          const isLast = i === chartData.points.length - 1;
          return (
            <Circle
              key={`dot-${i}`}
              cx={p.x}
              cy={p.y}
              r={isLast ? 5 : 3.5}
              fill={isLast ? '#00995D' : '#007A4B'}
              stroke="#FFFFFF"
              strokeWidth={isLast ? 2 : 1.5}
            />
          );
        })}
      </Svg>

      {/* Legendas do Eixo X em Flexbox Nativo (Zero gargalo SVG) */}
      <View className="flex-row justify-between px-2 pt-2 border-t border-slate-100 dark:border-slate-800/80">
        {labels.map((lbl, i) => (
          <Text
            key={`lbl-${i}-${lbl}`}
            className="text-[11px] font-medium text-slate-400 dark:text-slate-500 text-center"
          >
            {lbl}
          </Text>
        ))}
      </View>
    </View>
  );
});

ScoreLineChart.displayName = 'ScoreLineChart';

/**
 * Tela 7/14 — Detalhamento do Health Score (Módulo B)
 * Otimizada com zero recriação de nós SVG e transição instantânea de períodos.
 */
export default function HealthScoreScreen() {
  const router = useRouter();
  const [period, setPeriod] = useState<PeriodKey>('7 dias');

  const activeConfig = useMemo(() => {
    return PERIOD_MAP[period] || PERIOD_MAP['7 dias'];
  }, [period]);

  const averageScore = useMemo(() => {
    const scores = activeConfig.scores;
    if (!scores || scores.length === 0) return 82;
    return Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
  }, [activeConfig]);

  const handlePeriodChange = useCallback((p: string) => {
    safeHaptics.selection();
    setPeriod(p as PeriodKey);
  }, []);

  return (
    <SafeAreaView className="flex-1 bg-slate-50 dark:bg-backgroundDark">
      <View className="flex-row items-center justify-between px-6 pt-3 pb-2">
        <View className="flex-row items-center">
          <Pressable onPress={() => router.back()} className="mr-3 p-1 active:opacity-70">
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
        {/* Card Principal */}
        <Card className="items-center py-6 mb-4 rounded-3xl">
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
              {activeConfig.evolution}
            </Type>
          </View>
        </Card>

        {/* Seletor Segmentado */}
        <View className="flex-row bg-slate-200/70 dark:bg-cardDark rounded-2xl p-1 mb-4 border border-slate-300/40 dark:border-slate-800">
          {PERIODS.map((p) => (
            <PeriodTabButton
              key={p}
              label={p}
              isActive={period === p}
              onPress={handlePeriodChange}
            />
          ))}
        </View>

        {/* Gráfico */}
        <Card className="mb-5 rounded-3xl p-4">
          <View className="flex-row justify-between items-center mb-3">
            <Type variant="caption" weight="bold" color="text-ink-500">EVOLUÇÃO DO SCORE</Type>
            <Type variant="caption" color="text-brand-600 dark:text-brand-300" weight="semibold">
              Média: {averageScore} pts
            </Type>
          </View>
          <ScoreLineChart data={activeConfig.scores} labels={activeConfig.labels} />
        </Card>

        {/* Fatores Positivos */}
        <Type variant="h3" weight="bold" className="mb-3">Fatores que impactam seu score</Type>

        <Card className="mb-3 rounded-3xl" elevated={false}>
          <View className="flex-row items-center gap-2 mb-2">
            <AppIcon name="check" size={16} color="#00995D" />
            <Type variant="bodySmall" weight="bold" color="text-[#00995D] dark:text-[#B1D34B]">
              Fatores Positivos (+25 pts)
            </Type>
          </View>
          {FACTORS_POSITIVE.map((f, i) => (
            <FactorItem key={f.label} label={f.label} impact={f.impact} desc={f.desc} isPositive isFirst={i === 0} />
          ))}
        </Card>

        <Card className="mb-5 rounded-3xl" elevated={false}>
          <View className="flex-row items-center gap-2 mb-2">
            <AppIcon name="alert" size={16} color="#EF4444" />
            <Type variant="bodySmall" weight="bold" color="text-danger-500">
              Pontos de Atenção (−10 pts)
            </Type>
          </View>
          {FACTORS_ATTENTION.map((f, i) => (
            <FactorItem key={f.label} label={f.label} impact={f.impact} desc={f.desc} isPositive={false} isFirst={i === 0} />
          ))}
        </Card>

        {/* Metas */}
        <Type variant="h3" weight="bold" className="mb-3">Metas da semana</Type>
        <Card className="mb-3 rounded-3xl">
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
