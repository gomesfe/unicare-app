import React, { useState, useCallback, useTransition, memo, useMemo } from 'react';
import { View, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Svg, Circle } from 'react-native-svg';
import { useRouter } from 'expo-router';
import { safeHaptics } from '@/src/utils/haptics';
import { Type } from '@/src/components/ui/Type';
import { Card } from '@/src/components/ui/Card';
import { AppIcon, IconName } from '@/src/components/ui/AppIcon';

type Tab = 'food' | 'workout' | 'sleep';

interface TabItem {
  key: Tab;
  label: string;
  icon: IconName;
}

const TABS: TabItem[] = [
  { key: 'food', label: 'Alimentação', icon: 'food' },
  { key: 'workout', label: 'Treino', icon: 'fitness' },
  { key: 'sleep', label: 'Sono', icon: 'sleep' },
];

const INITIAL_TASKS: Record<Tab, { id: string; title: string; done: boolean; calories?: string }[]> = {
  food: [
    { id: 'f1', title: 'Reduzir sódio no almoço', done: true, calories: '420 kcal' },
    { id: 'f2', title: '2L de água ao longo do dia', done: true, calories: '0 kcal' },
    { id: 'f3', title: 'Evitar frituras e alimentos ultraprocessados', done: false, calories: '650 kcal' },
  ],
  workout: [
    { id: 'w1', title: '30min de caminhada rápida', done: true, calories: '160 kcal' },
    { id: 'w2', title: 'Alongamento matinal 10min', done: false, calories: '40 kcal' },
  ],
  sleep: [
    { id: 's1', title: 'Dormir até as 23h', done: false },
    { id: 's2', title: 'Sem telas 30min antes de dormir', done: false },
  ],
};

const WEEK = ['S', 'T', 'Q', 'Q', 'S', 'S', 'D'];
const ADHERENCE = [1, 1, 0.5, 1, 0, 1, 0];

interface TabButtonProps {
  item: TabItem;
  isActive: boolean;
  onPress: (key: Tab) => void;
}

const ActionPlanTabButton = memo(({ item, isActive, onPress }: TabButtonProps) => {
  return (
    <Pressable
      onPress={() => onPress(item.key)}
      className={`flex-1 items-center py-2.5 rounded-2xl active:opacity-75 ${
        isActive
          ? 'bg-ink-900 dark:bg-white shadow-sm'
          : 'bg-white dark:bg-cardDark border border-ink-100 dark:border-ink-700'
      }`}
    >
      <AppIcon
        name={item.icon}
        size={18}
        color={isActive ? '#00995D' : '#64748B'}
      />
      <Type
        variant="caption"
        weight="bold"
        color={isActive ? 'text-white dark:text-ink-900' : 'text-ink-500'}
        className="mt-0.5"
      >
        {item.label}
      </Type>
    </Pressable>
  );
});

ActionPlanTabButton.displayName = 'ActionPlanTabButton';

interface TaskProps {
  id: string;
  title: string;
  done: boolean;
  calories?: string;
  onToggle: (id: string) => void;
}

const TaskCardItem = memo(({ id, title, done, calories, onToggle }: TaskProps) => {
  return (
    <Pressable onPress={() => onToggle(id)} className="active:opacity-80">
      <Card
        tint="white"
        elevated={false}
        className="flex-row items-center justify-between py-3.5 px-4 rounded-2xl"
      >
        <View className="flex-row items-center flex-1 pr-2">
          <View
            className={`w-6 h-6 rounded-full border-2 items-center justify-center mr-3 ${
              done ? 'bg-[#00995D] border-[#00995D]' : 'border-ink-300 dark:border-slate-600'
            }`}
          >
            {done && <AppIcon name="check" size={14} color="#FFFFFF" />}
          </View>
          <Type
            variant="bodySmall"
            weight="medium"
            color={done ? 'text-ink-400' : 'text-ink-900 dark:text-white'}
            style={done ? { textDecorationLine: 'line-through' } : {}}
          >
            {title}
          </Type>
        </View>
        {calories && (
          <View className="bg-ink-50 dark:bg-ink-800 px-2 py-0.5 rounded-full">
            <Type variant="caption" color="text-ink-500">{calories}</Type>
          </View>
        )}
      </Card>
    </Pressable>
  );
});

TaskCardItem.displayName = 'TaskCardItem';

const MiniProgressCircle = memo(({ progress, color }: { progress: number; color: string }) => {
  const size = 36;
  const strokeWidth = 3.5;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const clampedProgress = Math.max(0, Math.min(1, progress || 0));
  const strokeDashoffset = circumference - clampedProgress * circumference;

  return (
    <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <Circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        stroke="#E2E8F0"
        strokeWidth={strokeWidth}
        fill="none"
      />
      <Circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeDasharray={circumference}
        strokeDashoffset={strokeDashoffset}
        strokeLinecap="round"
        fill="none"
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
      />
    </Svg>
  );
});

MiniProgressCircle.displayName = 'MiniProgressCircle';

/**
 * Tela 12/14 — Plano de Ação Personalizado (Módulo D)
 * Otimizada com abas e listas memoizadas para máxima fluidez.
 */
export default function ActionPlanScreen() {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>('food');
  const [optimisticTab, setOptimisticTab] = useState<Tab>('food');
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [, startTransition] = useTransition();

  const toggleTask = useCallback((tKey: Tab, id: string) => {
    safeHaptics.impact();
    setTasks((prev) => ({
      ...prev,
      [tKey]: prev[tKey].map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    }));
  }, []);

  const handleTabChange = useCallback((newTab: Tab) => {
    safeHaptics.impact();
    setOptimisticTab(newTab);
    startTransition(() => {
      setTab(newTab);
    });
  }, []);

  const currentTasks = useMemo(() => tasks[tab] || [], [tasks, tab]);

  return (
    <SafeAreaView className="flex-1 bg-slate-50 dark:bg-backgroundDark">
      <View className="flex-row items-center px-6 pt-3 pb-2">
        <Pressable onPress={() => router.back()} className="mr-3 p-1 active:opacity-70">
          <AppIcon name="arrow-back" size={24} color="#005C40" />
        </Pressable>
        <View className="flex-1">
          <Type variant="h2" weight="bold">Plano de Ação</Type>
          <Type variant="caption" color="text-ink-500">
            Acompanhamento diário das suas metas de saúde
          </Type>
        </View>
      </View>

      <ScrollView contentContainerClassName="px-6 pt-2 pb-12" showsVerticalScrollIndicator={false}>
        {/* Cápsulas de Status Diário */}
        <View className="flex-row gap-2.5 my-3">
          {/* Passos */}
          <Card tint="blue" className="flex-1 items-center py-3 px-1 rounded-3xl" elevated={false}>
            <View className="w-8 h-8 rounded-full bg-white dark:bg-ink-800 items-center justify-center mb-1 shadow-sm">
              <AppIcon name="footsteps" size={16} color="#0284C7" />
            </View>
            <Type variant="caption" weight="bold">5.420</Type>
            <Type variant="caption" color="text-ink-400" style={{ fontSize: 10 }}>passos</Type>
            <View className="w-10 h-10 items-center justify-center mt-1">
              <MiniProgressCircle progress={0.65} color="#38BDF8" />
              <Type variant="caption" weight="bold" color="text-[#0284C7]" style={{ fontSize: 9, position: 'absolute' }}>65%</Type>
            </View>
          </Card>

          {/* Calorias */}
          <Card tint="peach" className="flex-1 items-center py-3 px-1 rounded-3xl" elevated={false}>
            <View className="w-8 h-8 rounded-full bg-white dark:bg-ink-800 items-center justify-center mb-1 shadow-sm">
              <AppIcon name="flame" size={16} color="#D97706" />
            </View>
            <Type variant="caption" weight="bold">1.480</Type>
            <Type variant="caption" color="text-ink-400" style={{ fontSize: 10 }}>kcal</Type>
            <View className="w-10 h-10 items-center justify-center mt-1">
              <MiniProgressCircle progress={0.82} color="#F59E0B" />
              <Type variant="caption" weight="bold" color="text-[#D97706]" style={{ fontSize: 9, position: 'absolute' }}>82%</Type>
            </View>
          </Card>

          {/* Sono */}
          <Card tint="green" className="flex-1 items-center py-3 px-1 rounded-3xl" elevated={false}>
            <View className="w-8 h-8 rounded-full bg-white dark:bg-ink-800 items-center justify-center mb-1 shadow-sm">
              <AppIcon name="sleep" size={16} color="#059669" />
            </View>
            <Type variant="caption" weight="bold">7h 20m</Type>
            <Type variant="caption" color="text-ink-400" style={{ fontSize: 10 }}>sono</Type>
            <View className="w-10 h-10 items-center justify-center mt-1">
              <MiniProgressCircle progress={0.92} color="#10B981" />
              <Type variant="caption" weight="bold" color="text-[#059669]" style={{ fontSize: 9, position: 'absolute' }}>92%</Type>
            </View>
          </Card>
        </View>

        {/* Tabs de Filtro */}
        <View className="flex-row gap-2 my-2">
          {TABS.map((t) => (
            <ActionPlanTabButton
              key={t.key}
              item={t}
              isActive={optimisticTab === t.key}
              onPress={handleTabChange}
            />
          ))}
        </View>

        {/* Meta da Categoria */}
        <Card
          tint={tab === 'food' ? 'pink' : tab === 'workout' ? 'green' : 'peach'}
          className="my-3 rounded-3xl p-4"
        >
          <Type variant="caption" weight="bold" color="text-ink-500">META ATUAL</Type>
          <Type variant="body" weight="bold" className="mt-1">
            {tab === 'food' && 'Reduzir sódio e manter hidratação em 2.5L/dia'}
            {tab === 'workout' && '150min de atividade física moderada por semana'}
            {tab === 'sleep' && '7h a 8h de sono regular com rotina relaxante'}
          </Type>
        </Card>

        {/* Lista de Tarefas do Dia */}
        <Type variant="h3" weight="bold" className="mb-2 mt-1">Tarefas de Hoje</Type>
        <View className="gap-2.5 mb-5">
          {currentTasks.map((task) => (
            <TaskCardItem
              key={task.id}
              id={task.id}
              title={task.title}
              done={task.done}
              calories={task.calories}
              onToggle={(id) => toggleTask(tab, id)}
            />
          ))}
        </View>

        {/* Aderência Semanal */}
        <Type variant="h3" weight="bold" className="mb-2">Aderência da Semana</Type>
        <Card tint="white" className="rounded-3xl p-4">
          <View className="flex-row justify-between py-1">
            {WEEK.map((day, i) => (
              <View key={`week-day-${i}`} className="items-center gap-1.5">
                <Type variant="caption" color="text-ink-400">{day}</Type>
                <View
                  className={`w-8 h-8 rounded-full items-center justify-center ${
                    ADHERENCE[i] === 1
                      ? 'bg-[#00995D]'
                      : ADHERENCE[i] === 0.5
                      ? 'bg-[#E8A33D]'
                      : 'bg-ink-100 dark:bg-ink-700'
                  }`}
                >
                  {ADHERENCE[i] === 1 && (
                    <AppIcon name="check" size={14} color="#FFFFFF" />
                  )}
                  {ADHERENCE[i] === 0.5 && (
                    <Type variant="caption" color="text-white" weight="bold">~</Type>
                  )}
                </View>
              </View>
            ))}
          </View>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}
