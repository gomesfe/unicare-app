import React from 'react';
import { View, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Svg, Circle, Path, Polyline } from 'react-native-svg';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { safeHaptics } from '@/src/utils/haptics';
import { Type } from '@/src/components/ui/Type';
import { AppIcon } from '@/src/components/ui/AppIcon';
import { ModularGridContainer } from '@/src/components/modular-grid/ModularGridContainer';
import { useModularGridStore } from '@/src/components/modular-grid/useModularGridStore';
import { useAppStore } from '@/src/theme/useAppStore';
import { WidgetItem } from '@/src/components/modular-grid/types';

/**
 * Tela 6/14 — Dashboard Principal com Sistema Modular de Widgets estilo iOS
 * Totalmente adaptável por tamanho (small 1x1, medium 2x1, large 2x2) sem quebras de layout.
 */
export default function HomeScreen() {
  const router = useRouter();
  const user = useAppStore((s) => s.user);
  const isEditMode = useModularGridStore((s) => s.isEditMode);
  const setEditMode = useModularGridStore((s) => s.setEditMode);
  const toggleEditMode = useModularGridStore((s) => s.toggleEditMode);

  const userInitials = user?.name
    ? user.name.split(' ').map((n) => n[0]).filter(Boolean).slice(0, 2).join('').toUpperCase()
    : 'UC';
  const userFirstName = user?.firstName || (user?.name ? user.name.split(' ')[0] : 'Beneficiário');
  const userFullName = user?.name || 'Beneficiário Unimed';
  const userCardNumber = user?.unimedCardNumber || '0054 8291 0023 9910 0';

  const handleNavigate = (widget: WidgetItem) => {
    if (isEditMode) return;
    safeHaptics.impact();
    switch (widget.type) {
      case 'healthScore':
        router.push('/(tabs)/score');
        break;
      case 'sleep':
      case 'water':
      case 'food':
      case 'exercise':
        router.push('/action-plan');
        break;
      case 'heart':
        router.push('/checkin');
        break;
      case 'exams':
        router.push('/exams/scanner');
        break;
      case 'card':
        router.push('/card');
        break;
    }
  };

  const renderWidgetContent = (widget: WidgetItem) => {
    const isSmall = widget.size === 'small';
    const isMedium = widget.size === 'medium';
    const isLarge = widget.size === 'large';

    switch (widget.type) {
      // 1. HEALTH SCORE
      case 'healthScore':
        if (isSmall) {
          return (
            <View className="flex-1 justify-between py-0.5">
              <View className="flex-row items-center justify-between">
                <View className="flex-row items-baseline gap-1">
                  <Type variant="h1" weight="bold" color="text-[#00995D] dark:text-[#B1D34B]">
                    82
                  </Type>
                  <Type variant="caption" color="text-ink-400">/100</Type>
                </View>
                <View className="w-9 h-9 items-center justify-center">
                  <Svg width={36} height={36} viewBox="0 0 36 36">
                    <Circle cx="18" cy="18" r="14" stroke="#E2E8F0" strokeWidth="4" fill="none" />
                    <Circle
                      cx="18"
                      cy="18"
                      r="14"
                      stroke="#00995D"
                      strokeWidth="4"
                      strokeDasharray={`${2 * Math.PI * 14}`}
                      strokeDashoffset={`${2 * Math.PI * 14 * (1 - 0.82)}`}
                      strokeLinecap="round"
                      fill="none"
                      transform="rotate(-90 18 18)"
                    />
                  </Svg>
                  <View className="absolute">
                    <AppIcon name="shield" size={11} color="#00995D" />
                  </View>
                </View>
              </View>
              <View>
                <Type variant="caption" color="text-[#005C40] dark:text-[#B1D34B]" weight="bold" numberOfLines={1}>
                  Grau A · Excelente
                </Type>
                <Type variant="caption" color="text-ink-400" style={{ fontSize: 10 }}>
                  +4% no mês
                </Type>
              </View>
            </View>
          );
        }

        if (isMedium) {
          return (
            <View className="flex-1 flex-row items-center justify-between py-1">
              <View className="flex-1 pr-3 justify-center">
                <View className="flex-row items-baseline gap-2">
                  <Type variant="display" weight="bold" color="text-[#00995D] dark:text-[#B1D34B]">
                    82
                  </Type>
                  <Type variant="body" color="text-ink-400">/100</Type>
                  <View className="bg-emerald-100 dark:bg-emerald-900 px-2 py-0.5 rounded-full">
                    <Type variant="caption" color="text-[#005C40] dark:text-[#B1D34B]" weight="bold">
                      Grau A
                    </Type>
                  </View>
                </View>
                <Type variant="caption" color="text-ink-600 dark:text-ink-300" numberOfLines={1} className="mt-0.5">
                  Risco cardiovascular baixo · +4% vs mês anterior
                </Type>
              </View>
              <View className="w-14 h-14 items-center justify-center">
                <Svg width={56} height={56} viewBox="0 0 56 56">
                  <Circle cx="28" cy="28" r="22" stroke="#E2E8F0" strokeWidth="5" fill="none" />
                  <Circle
                    cx="28"
                    cy="28"
                    r="22"
                    stroke="#00995D"
                    strokeWidth="5"
                    strokeDasharray={`${2 * Math.PI * 22}`}
                    strokeDashoffset={`${2 * Math.PI * 22 * (1 - 0.82)}`}
                    strokeLinecap="round"
                    fill="none"
                    transform="rotate(-90 28 28)"
                  />
                </Svg>
                <View className="absolute">
                  <AppIcon name="shield" size={18} color="#00995D" />
                </View>
              </View>
            </View>
          );
        }

        // Large (2x2)
        return (
          <View className="flex-1 justify-between py-1">
            <View className="flex-row items-center justify-between">
              <View>
                <View className="flex-row items-baseline gap-1.5">
                  <Type variant="display" weight="bold" color="text-[#00995D] dark:text-[#B1D34B]">
                    82
                  </Type>
                  <Type variant="body" color="text-ink-400">/100</Type>
                </View>
                <Type variant="caption" color="text-[#005C40] dark:text-[#B1D34B]" weight="bold">
                  Grau A · Excelente (+4% no mês)
                </Type>
              </View>
              <View className="w-14 h-14 items-center justify-center">
                <Svg width={56} height={56} viewBox="0 0 56 56">
                  <Circle cx="28" cy="28" r="22" stroke="#E2E8F0" strokeWidth="5" fill="none" />
                  <Circle
                    cx="28"
                    cy="28"
                    r="22"
                    stroke="#00995D"
                    strokeWidth="5"
                    strokeDasharray={`${2 * Math.PI * 22}`}
                    strokeDashoffset={`${2 * Math.PI * 22 * (1 - 0.82)}`}
                    strokeLinecap="round"
                    fill="none"
                    transform="rotate(-90 28 28)"
                  />
                </Svg>
                <View className="absolute">
                  <AppIcon name="shield" size={18} color="#00995D" />
                </View>
              </View>
            </View>

            {/* 4 Indicadores Rápidos */}
            <View className="flex-row flex-wrap justify-between gap-1.5 my-1.5">
              <View className="w-[48%] bg-white dark:bg-slate-800 p-2 rounded-xl border border-slate-200 dark:border-slate-700">
                <Type variant="caption" color="text-ink-400" style={{ fontSize: 9 }}>SONO</Type>
                <Type variant="bodySmall" weight="bold">7h 20m (92%)</Type>
              </View>
              <View className="w-[48%] bg-white dark:bg-slate-800 p-2 rounded-xl border border-slate-200 dark:border-slate-700">
                <Type variant="caption" color="text-ink-400" style={{ fontSize: 9 }}>ÁGUA</Type>
                <Type variant="bodySmall" weight="bold">1.6L (80%)</Type>
              </View>
              <View className="w-[48%] bg-white dark:bg-slate-800 p-2 rounded-xl border border-slate-200 dark:border-slate-700">
                <Type variant="caption" color="text-ink-400" style={{ fontSize: 9 }}>PASSOS</Type>
                <Type variant="bodySmall" weight="bold">5.420 / 10k</Type>
              </View>
              <View className="w-[48%] bg-white dark:bg-slate-800 p-2 rounded-xl border border-slate-200 dark:border-slate-700">
                <Type variant="caption" color="text-ink-400" style={{ fontSize: 9 }}>CALORIAS</Type>
                <Type variant="bodySmall" weight="bold">1.480 kcal</Type>
              </View>
            </View>

            <View className="pt-1.5 border-t border-slate-200 dark:border-slate-800 flex-row justify-between items-center">
              <Type variant="caption" color="text-ink-600 dark:text-ink-300" numberOfLines={1} className="flex-1 pr-2">
                Rotina mantém score excelente
              </Type>
              <Type variant="caption" weight="bold" color="text-[#00995D]">
                Ver análise →
              </Type>
            </View>
          </View>
        );

      // 2. SLEEP
      case 'sleep':
        if (isSmall) {
          return (
            <View className="flex-1 justify-between py-0.5">
              <View>
                <Type variant="h2" weight="bold">7h 20m</Type>
                <Type variant="caption" color="text-ink-500">Meta: 8h (92%)</Type>
              </View>
              <View className="flex-row items-end gap-1.5 h-6">
                {[5, 7, 8, 6, 8, 7.5, 7.3].map((val, idx) => (
                  <View
                    key={idx}
                    className="flex-1 rounded-full bg-orange-400"
                    style={{ height: `${(val / 8) * 100}%` }}
                  />
                ))}
              </View>
            </View>
          );
        }

        if (isMedium) {
          return (
            <View className="flex-1 flex-row items-center justify-between py-1">
              <View className="justify-center">
                <Type variant="display" weight="bold">7h 20m</Type>
                <Type variant="caption" color="text-ink-600 dark:text-ink-300" className="mt-0.5">
                  Qualidade: Ótima · REM: 1h 45m (92% da meta)
                </Type>
              </View>
              <View className="flex-row items-end gap-2 h-10 w-28 pb-1">
                {[5.5, 6.8, 7.5, 6.2, 8.0, 7.8, 7.3].map((val, idx) => (
                  <View key={idx} className="flex-1 items-center">
                    <View
                      className={`w-full rounded-full ${idx === 6 ? 'bg-orange-500' : 'bg-orange-300 dark:bg-orange-400'}`}
                      style={{ height: `${(val / 8.5) * 100}%` }}
                    />
                  </View>
                ))}
              </View>
            </View>
          );
        }

        // Large (2x2)
        return (
          <View className="flex-1 justify-between py-1">
            <View className="flex-row justify-between items-start">
              <View>
                <Type variant="display" weight="bold">7h 20m</Type>
                <Type variant="caption" color="text-[#D97706] dark:text-[#FBBF24]" weight="bold">
                  Sono Reparador · 92% da meta
                </Type>
              </View>
              <View className="bg-orange-100 dark:bg-orange-950 px-2.5 py-1 rounded-xl">
                <Type variant="caption" weight="bold" color="text-orange-700 dark:text-orange-300" style={{ fontSize: 10 }}>
                  Eficiência 88%
                </Type>
              </View>
            </View>

            {/* Histórico 7 Dias com labels */}
            <View className="bg-white dark:bg-slate-800 p-2.5 rounded-2xl border border-slate-200 dark:border-slate-700">
              <View className="flex-row justify-between items-end h-16 pb-1">
                {[
                  { d: 'S', h: 6.5 },
                  { d: 'T', h: 7.0 },
                  { d: 'Q', h: 8.0 },
                  { d: 'Q', h: 6.2 },
                  { d: 'S', h: 8.2 },
                  { d: 'S', h: 7.8 },
                  { d: 'D', h: 7.3 },
                ].map((item, idx) => (
                  <View key={idx} className="items-center flex-1">
                    <View
                      className={`w-3.5 rounded-full ${idx === 6 ? 'bg-orange-500' : 'bg-orange-300 dark:bg-orange-400'}`}
                      style={{ height: `${(item.h / 9) * 100}%` }}
                    />
                    <Type variant="caption" color="text-ink-400" className="mt-1" style={{ fontSize: 9 }}>
                      {item.d}
                    </Type>
                  </View>
                ))}
              </View>
            </View>

            <View className="pt-1.5 border-t border-slate-200 dark:border-slate-800 flex-row justify-between items-center">
              <Type variant="caption" color="text-ink-600 dark:text-ink-300">
                Profundo: 2h 10m · REM: 1h 45m
              </Type>
              <Type variant="caption" weight="bold" color="text-[#D97706]">
                Ver sono →
              </Type>
            </View>
          </View>
        );

      // 3. WATER
      case 'water':
        if (isSmall) {
          return (
            <View className="flex-1 justify-between py-0.5">
              <View>
                <Type variant="h2" weight="bold" color="text-[#0284C7]">1.6L</Type>
                <Type variant="caption" color="text-ink-500">de 2.0L (80%)</Type>
              </View>
              <View className="w-full h-6 overflow-hidden rounded-xl bg-blue-100 dark:bg-blue-950 relative justify-center">
                <Svg width="100%" height="24" viewBox="0 0 100 24" preserveAspectRatio="none">
                  <Path d="M0 12 Q 25 6, 50 12 T 100 12 L 100 24 L 0 24 Z" fill="#38BDF8" opacity={0.9} />
                </Svg>
                <Type variant="caption" weight="bold" color="text-blue-900 dark:text-blue-100" className="absolute self-center" style={{ fontSize: 9 }}>
                  80%
                </Type>
              </View>
            </View>
          );
        }

        if (isMedium) {
          return (
            <View className="flex-1 flex-row items-center justify-between py-1">
              <View className="justify-center flex-1 pr-4">
                <Type variant="display" weight="bold" color="text-[#0284C7]">1.6L</Type>
                <Type variant="caption" color="text-ink-600 dark:text-ink-300" className="mt-0.5">
                  Faltam 400ml para a meta diária de 2.0L
                </Type>
              </View>
              <View className="w-32 h-10 overflow-hidden rounded-2xl bg-blue-100 dark:bg-blue-950 relative justify-center">
                <Svg width="100%" height="40" viewBox="0 0 100 40" preserveAspectRatio="none">
                  <Path d="M0 20 Q 25 10, 50 20 T 100 20 L 100 40 L 0 40 Z" fill="#38BDF8" opacity={0.85} />
                </Svg>
                <Type variant="caption" weight="bold" color="text-blue-950 dark:text-blue-100" className="absolute self-center" style={{ fontSize: 11 }}>
                  80% atingido
                </Type>
              </View>
            </View>
          );
        }

        // Large (2x2)
        return (
          <View className="flex-1 justify-between py-1">
            <View className="flex-row justify-between items-start">
              <View>
                <Type variant="display" weight="bold" color="text-[#0284C7]">1.6L</Type>
                <Type variant="caption" color="text-blue-700 dark:text-blue-300" weight="bold">
                  80% da meta de 2.000 ml
                </Type>
              </View>
              <View className="bg-blue-100 dark:bg-blue-950 px-2.5 py-1 rounded-xl">
                <Type variant="caption" weight="bold" color="text-blue-800 dark:text-blue-200" style={{ fontSize: 10 }}>
                  Próximo: 11:30
                </Type>
              </View>
            </View>

            {/* Linha do tempo de ingestão */}
            <View className="bg-white dark:bg-slate-800 p-2.5 rounded-2xl border border-slate-200 dark:border-slate-700">
              <Type variant="caption" color="text-ink-400" className="mb-1.5" style={{ fontSize: 10 }}>REGISTROS DE HOJE</Type>
              <View className="flex-row justify-between">
                <View className="items-center"><Type variant="caption" weight="bold">08:00</Type><Type variant="caption" color="text-blue-600" style={{ fontSize: 10 }}>+400ml</Type></View>
                <View className="items-center"><Type variant="caption" weight="bold">10:15</Type><Type variant="caption" color="text-blue-600" style={{ fontSize: 10 }}>+500ml</Type></View>
                <View className="items-center"><Type variant="caption" weight="bold">12:30</Type><Type variant="caption" color="text-blue-600" style={{ fontSize: 10 }}>+400ml</Type></View>
                <View className="items-center"><Type variant="caption" weight="bold">14:00</Type><Type variant="caption" color="text-blue-600" style={{ fontSize: 10 }}>+300ml</Type></View>
              </View>
            </View>

            <View className="pt-1.5 border-t border-slate-200 dark:border-slate-800 flex-row justify-between items-center">
              <Type variant="caption" color="text-ink-600 dark:text-ink-300">
                Faltam 400ml para completar
              </Type>
              <Type variant="caption" weight="bold" color="text-[#0284C7]">
                + Registrar copo
              </Type>
            </View>
          </View>
        );

      // 4. FOOD
      case 'food':
        if (isSmall) {
          return (
            <View className="flex-1 justify-between py-0.5">
              <View>
                <Type variant="h2" weight="bold" color="text-[#EC4899]">1.480</Type>
                <Type variant="caption" color="text-ink-500">kcal (74%)</Type>
              </View>
              <View className="h-2 bg-pink-100 dark:bg-pink-950 rounded-full overflow-hidden">
                <View className="h-full bg-pink-500 rounded-full" style={{ width: '74%' }} />
              </View>
              <Type variant="caption" color="text-ink-400" style={{ fontSize: 10 }}>
                520 kcal restantes
              </Type>
            </View>
          );
        }

        if (isMedium) {
          return (
            <View className="flex-1 flex-row items-center justify-between py-1">
              <View className="justify-center">
                <Type variant="display" weight="bold" color="text-[#EC4899]">1.480</Type>
                <Type variant="caption" color="text-ink-600 dark:text-ink-300" className="mt-0.5">
                  kcal consumidas · 520 kcal restantes de 2.000
                </Type>
              </View>
              <View className="gap-1 w-28">
                <View className="flex-row items-center gap-1.5"><View className="w-2 h-2 rounded-full bg-pink-500" /><Type variant="caption" style={{ fontSize: 10 }}>Carb: 180g</Type></View>
                <View className="flex-row items-center gap-1.5"><View className="w-2 h-2 rounded-full bg-orange-400" /><Type variant="caption" style={{ fontSize: 10 }}>Prot: 92g</Type></View>
                <View className="flex-row items-center gap-1.5"><View className="w-2 h-2 rounded-full bg-emerald-500" /><Type variant="caption" style={{ fontSize: 10 }}>Gord: 48g</Type></View>
              </View>
            </View>
          );
        }

        // Large (2x2)
        return (
          <View className="flex-1 justify-between py-1">
            <View className="flex-row justify-between items-start">
              <View>
                <Type variant="display" weight="bold" color="text-[#EC4899]">1.480</Type>
                <Type variant="caption" color="text-pink-700 dark:text-pink-300" weight="bold">
                  kcal consumidas · 520 kcal restantes
                </Type>
              </View>
              <View className="bg-pink-100 dark:bg-pink-950 px-2.5 py-1 rounded-xl">
                <Type variant="caption" weight="bold" color="text-pink-700 dark:text-pink-300" style={{ fontSize: 10 }}>
                  74% Meta
                </Type>
              </View>
            </View>

            {/* Macro Breakdown */}
            <View className="bg-white dark:bg-slate-800 p-2.5 rounded-2xl border border-slate-200 dark:border-slate-700 gap-2">
              <View>
                <View className="flex-row justify-between mb-0.5"><Type variant="caption" style={{ fontSize: 10 }}>Carboidratos (180g / 220g)</Type><Type variant="caption" weight="bold" style={{ fontSize: 10 }}>81%</Type></View>
                <View className="h-1.5 bg-pink-100 dark:bg-pink-950 rounded-full overflow-hidden"><View className="h-full bg-pink-500 rounded-full" style={{ width: '81%' }} /></View>
              </View>
              <View>
                <View className="flex-row justify-between mb-0.5"><Type variant="caption" style={{ fontSize: 10 }}>Proteínas (92g / 110g)</Type><Type variant="caption" weight="bold" style={{ fontSize: 10 }}>83%</Type></View>
                <View className="h-1.5 bg-orange-100 dark:bg-orange-950 rounded-full overflow-hidden"><View className="h-full bg-orange-400 rounded-full" style={{ width: '83%' }} /></View>
              </View>
              <View>
                <View className="flex-row justify-between mb-0.5"><Type variant="caption" style={{ fontSize: 10 }}>Gorduras (48g / 65g)</Type><Type variant="caption" weight="bold" style={{ fontSize: 10 }}>73%</Type></View>
                <View className="h-1.5 bg-emerald-100 dark:bg-emerald-950 rounded-full overflow-hidden"><View className="h-full bg-emerald-500 rounded-full" style={{ width: '73%' }} /></View>
              </View>
            </View>

            <View className="pt-1.5 border-t border-slate-200 dark:border-slate-800 flex-row justify-between items-center">
              <Type variant="caption" color="text-ink-600 dark:text-ink-300">
                Café (420) · Almoço (680) · Lanche (380)
              </Type>
              <Type variant="caption" weight="bold" color="text-[#EC4899]">
                + Diário
              </Type>
            </View>
          </View>
        );

      // 5. EXERCISE
      case 'exercise':
        if (isSmall) {
          return (
            <View className="flex-1 justify-between py-0.5">
              <View>
                <Type variant="h2" weight="bold" color="text-[#00995D]">5.420</Type>
                <Type variant="caption" color="text-ink-500">passos hoje</Type>
              </View>
              <View className="flex-row items-center justify-between">
                <Type variant="caption" color="text-ink-400" style={{ fontSize: 10 }}>4.2 km · 340 kcal</Type>
                <View className="w-7 h-7 rounded-full bg-emerald-100 dark:bg-emerald-950 items-center justify-center">
                  <AppIcon name="footsteps" size={14} color="#00995D" />
                </View>
              </View>
            </View>
          );
        }

        if (isMedium) {
          return (
            <View className="flex-1 flex-row items-center justify-between py-1">
              <View className="justify-center flex-1 pr-3">
                <Type variant="display" weight="bold" color="text-[#00995D]">5.420</Type>
                <Type variant="caption" color="text-ink-600 dark:text-ink-300" className="mt-0.5">
                  passos hoje · 4.2 km percorridos · 340 kcal gastas
                </Type>
              </View>
              <View className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-950 items-center justify-center">
                <AppIcon name="footsteps" size={22} color="#00995D" />
              </View>
            </View>
          );
        }

        // Large (2x2)
        return (
          <View className="flex-1 justify-between py-1">
            <View className="flex-row justify-between items-start">
              <View>
                <Type variant="display" weight="bold" color="text-[#00995D]">5.420</Type>
                <Type variant="caption" color="text-[#005C40] dark:text-[#B1D34B]" weight="bold">
                  passos hoje · 4.2 km · 340 kcal
                </Type>
              </View>
              <View className="bg-emerald-100 dark:bg-emerald-950 px-2.5 py-1 rounded-xl">
                <Type variant="caption" weight="bold" color="text-emerald-800 dark:text-emerald-200" style={{ fontSize: 10 }}>
                  54% Meta 10k
                </Type>
              </View>
            </View>

            {/* Atividades do dia */}
            <View className="bg-white dark:bg-slate-800 p-2.5 rounded-2xl border border-slate-200 dark:border-slate-700 gap-1.5">
              <View className="flex-row justify-between items-center"><Type variant="caption" weight="bold">Caminhada Matinal</Type><Type variant="caption" color="text-[#00995D]" weight="bold">32 min · 3.100 passos</Type></View>
              <View className="flex-row justify-between items-center"><Type variant="caption" weight="bold">Deslocamento Tarde</Type><Type variant="caption" color="text-[#00995D]" weight="bold">20 min · 2.320 passos</Type></View>
            </View>

            <View className="pt-1.5 border-t border-slate-200 dark:border-slate-800 flex-row justify-between items-center">
              <Type variant="caption" color="text-ink-600 dark:text-ink-300">
                Meta recomendada: 10.000 passos
              </Type>
              <Type variant="caption" weight="bold" color="text-[#00995D]">
                Ver treino →
              </Type>
            </View>
          </View>
        );

      // 6. HEART
      case 'heart':
        if (isSmall) {
          return (
            <View className="flex-1 justify-between py-0.5">
              <View>
                <Type variant="h2" weight="bold" color="text-[#EA580C]">72</Type>
                <Type variant="caption" color="text-ink-500">BPM · Repouso</Type>
              </View>
              <Svg width="100%" height="20" viewBox="0 0 100 20">
                <Polyline
                  points="0,10 25,10 35,2 45,18 55,7 65,12 75,10 100,10"
                  fill="none"
                  stroke="#EA580C"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </Svg>
            </View>
          );
        }

        if (isMedium) {
          return (
            <View className="flex-1 flex-row items-center justify-between py-1">
              <View className="justify-center flex-1 pr-3">
                <Type variant="display" weight="bold" color="text-[#EA580C]">72 BPM</Type>
                <Type variant="caption" color="text-ink-600 dark:text-ink-300" className="mt-0.5">
                  Frequência em repouso · Faixa hoje: 62 - 118 BPM
                </Type>
              </View>
              <View className="w-28 h-10 justify-center">
                <Svg width="100%" height="28" viewBox="0 0 100 28">
                  <Polyline
                    points="0,14 25,14 35,2 45,26 55,8 65,16 75,14 100,14"
                    fill="none"
                    stroke="#EA580C"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </Svg>
              </View>
            </View>
          );
        }

        // Large (2x2)
        return (
          <View className="flex-1 justify-between py-1">
            <View className="flex-row justify-between items-start">
              <View>
                <Type variant="display" weight="bold" color="text-[#EA580C]">72 BPM</Type>
                <Type variant="caption" color="text-[#EA580C] dark:text-[#FDBA74]" weight="bold">
                  Cardiovascular Estável · Normal
                </Type>
              </View>
              <View className="bg-orange-100 dark:bg-orange-950 px-2.5 py-1 rounded-xl">
                <Type variant="caption" weight="bold" color="text-orange-800 dark:text-orange-200" style={{ fontSize: 10 }}>
                  Mín: 62 · Máx: 118
                </Type>
              </View>
            </View>

            {/* Traçado ECG Ampliado */}
            <View className="bg-white dark:bg-slate-800 p-2.5 rounded-2xl border border-slate-200 dark:border-slate-700">
              <Svg width="100%" height="40" viewBox="0 0 200 40">
                <Polyline
                  points="0,20 40,20 55,4 70,36 85,12 100,24 115,20 145,20 160,6 175,34 190,14 200,20"
                  fill="none"
                  stroke="#EA580C"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </Svg>
            </View>

            <View className="pt-1.5 border-t border-slate-200 dark:border-slate-800 flex-row justify-between items-center">
              <Type variant="caption" color="text-ink-600 dark:text-ink-300">
                VFC: 58ms (Excelente) · Estresse baixo
              </Type>
              <Type variant="caption" weight="bold" color="text-[#EA580C]">
                Check-in →
              </Type>
            </View>
          </View>
        );

      // 7. EXAMS
      case 'exams':
        if (isSmall) {
          return (
            <View className="flex-1 justify-between py-0.5">
              <View>
                <Type variant="bodySmall" weight="bold" color="text-[#8B5CF6]">
                  Novo Laudo
                </Type>
                <Type variant="caption" color="text-ink-500" numberOfLines={1}>
                  Hemograma IA
                </Type>
              </View>
              <View className="bg-purple-100 dark:bg-purple-950 py-1 px-2 rounded-xl flex-row items-center gap-1 self-start">
                <AppIcon name="shield" size={11} color="#8B5CF6" />
                <Type variant="caption" weight="bold" color="text-purple-700 dark:text-purple-300" style={{ fontSize: 9 }}>
                  Traduzido
                </Type>
              </View>
            </View>
          );
        }

        if (isMedium) {
          return (
            <View className="flex-1 flex-row items-center justify-between py-1">
              <View className="justify-center flex-1 pr-3">
                <Type variant="h3" weight="bold" color="text-[#8B5CF6]">Hemograma Completo IA</Type>
                <Type variant="caption" color="text-ink-600 dark:text-ink-300" className="mt-0.5" numberOfLines={1}>
                  18 biomarcadores analisados · Todos dentro da faixa ideal
                </Type>
              </View>
              <View className="bg-purple-100 dark:bg-purple-950 py-1.5 px-3 rounded-xl flex-row items-center gap-1">
                <AppIcon name="shield" size={13} color="#8B5CF6" />
                <Type variant="caption" weight="bold" color="text-purple-700 dark:text-purple-300" style={{ fontSize: 11 }}>
                  Traduzido
                </Type>
              </View>
            </View>
          );
        }

        // Large (2x2)
        return (
          <View className="flex-1 justify-between py-1">
            <View className="flex-row justify-between items-start">
              <View>
                <Type variant="h2" weight="bold" color="text-[#8B5CF6]">Hemograma Completo IA</Type>
                <Type variant="caption" color="text-purple-700 dark:text-purple-300" weight="bold">
                  Laudo traduzido por Inteligência Artificial
                </Type>
              </View>
              <View className="bg-purple-100 dark:bg-purple-950 px-2.5 py-1 rounded-xl">
                <Type variant="caption" weight="bold" color="text-purple-800 dark:text-purple-200" style={{ fontSize: 10 }}>
                  18/18 Normais
                </Type>
              </View>
            </View>

            {/* Destaque de 3 Biomarcadores */}
            <View className="bg-white dark:bg-slate-800 p-2.5 rounded-2xl border border-slate-200 dark:border-slate-700 gap-1.5">
              <View className="flex-row justify-between items-center"><Type variant="caption" weight="bold">Hemoglobina</Type><Type variant="caption" color="text-purple-700 dark:text-purple-300" weight="bold">14.2 g/dL (Ideal)</Type></View>
              <View className="flex-row justify-between items-center"><Type variant="caption" weight="bold">Glicemia em Jejum</Type><Type variant="caption" color="text-purple-700 dark:text-purple-300" weight="bold">89 mg/dL (Ótimo)</Type></View>
              <View className="flex-row justify-between items-center"><Type variant="caption" weight="bold">Colesterol Total</Type><Type variant="caption" color="text-purple-700 dark:text-purple-300" weight="bold">172 mg/dL (Normal)</Type></View>
            </View>

            <View className="pt-1.5 border-t border-slate-200 dark:border-slate-800 flex-row justify-between items-center">
              <Type variant="caption" color="text-ink-600 dark:text-ink-300">
                Sem alterações críticas detectadas
              </Type>
              <Type variant="caption" weight="bold" color="text-[#8B5CF6]">
                Abrir Laudo IA →
              </Type>
            </View>
          </View>
        );

      // 8. CARD
      case 'card':
        if (isSmall) {
          return (
            <View className="flex-1 justify-between py-0.5">
              <View>
                <Type variant="caption" color="text-ink-400" style={{ fontSize: 10 }}>Plano Ativo</Type>
                <Type variant="bodySmall" weight="bold" numberOfLines={1}>Unimed Nacional</Type>
              </View>
              <View className="flex-row items-center justify-between">
                <Type variant="caption" color="text-ink-500" style={{ fontSize: 10 }}>•••• 8291</Type>
                <View className="bg-[#00995D] px-2 py-0.5 rounded-full">
                  <Type variant="caption" weight="bold" color="text-white" style={{ fontSize: 9 }}>
                    24h
                  </Type>
                </View>
              </View>
            </View>
          );
        }

        if (isMedium) {
          return (
            <View className="flex-1 justify-between py-1">
              <View className="flex-row justify-between items-start">
                <View>
                  <Type variant="caption" color="text-ink-400" style={{ fontSize: 10 }}>Plano Ativo Especial</Type>
                  <Type variant="h3" weight="bold">Unimed Nacional</Type>
                </View>
                <View className="bg-[#00995D] px-2.5 py-0.5 rounded-full">
                  <Type variant="caption" weight="bold" color="text-white" style={{ fontSize: 10 }}>
                    24h Ativo
                  </Type>
                </View>
              </View>
              <View className="flex-row justify-between items-end mt-1 pt-1.5 border-t border-slate-100 dark:border-slate-800">
                <Type variant="caption" color="text-ink-600 dark:text-ink-300">
                  {userFullName} · {userCardNumber}
                </Type>
                <Type variant="caption" weight="bold" color="text-[#00995D]">
                  Abrir Carteirinha →
                </Type>
              </View>
            </View>
          );
        }

        // Large (2x2)
        return (
          <View className="flex-1 justify-between py-1">
            <View className="flex-row justify-between items-start">
              <View>
                <Type variant="caption" color="text-ink-400" style={{ fontSize: 10 }}>CARTEIRINHA DIGITAL</Type>
                <Type variant="h2" weight="bold">Unimed Nacional</Type>
              </View>
              <View className="bg-[#00995D] px-2.5 py-1 rounded-full">
                <Type variant="caption" weight="bold" color="text-white" style={{ fontSize: 10 }}>
                  Plano Especial · Apartamento
                </Type>
              </View>
            </View>

            {/* Cartão Virtual em Destaque */}
            <View className="bg-slate-900 dark:bg-black p-3.5 rounded-2xl justify-between shadow-sm">
              <View className="flex-row justify-between items-center mb-2">
                <Type variant="caption" color="text-slate-300" weight="bold">{userFullName.toUpperCase()}</Type>
                <View className="w-5 h-5 rounded-full bg-[#00995D] items-center justify-center">
                  <AppIcon name="shield" size={11} color="#FFFFFF" />
                </View>
              </View>
              <Type variant="bodySmall" weight="bold" color="text-white" style={{ letterSpacing: 1.5 }}>
                {userCardNumber}
              </Type>
              <View className="flex-row justify-between items-center mt-2 pt-1.5 border-t border-slate-800">
                <Type variant="caption" color="text-slate-400" style={{ fontSize: 9 }}>Validade: 12/2028</Type>
                <Type variant="caption" color="text-[#B1D34B]" weight="bold" style={{ fontSize: 9 }}>Nacional + Urgência</Type>
              </View>
            </View>

            <View className="pt-1.5 border-t border-slate-200 dark:border-slate-800 flex-row justify-between items-center">
              <Type variant="caption" color="text-ink-600 dark:text-ink-300">
                Pronto Atendimento Virtual 24h
              </Type>
              <Type variant="caption" weight="bold" color="text-[#00995D]">
                Acessar Telemedicina →
              </Type>
            </View>
          </View>
        );
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-slate-50 dark:bg-backgroundDark">
      {/* Top Header */}
      <View className="flex-row items-center justify-between px-6 pt-3 pb-2">
        <View className="flex-row items-center gap-3">
          <View className="w-11 h-11 rounded-full bg-slate-200 dark:bg-slate-800 items-center justify-center border border-slate-300 dark:border-slate-700 shadow-sm">
            <Type variant="body" weight="bold" color="text-[#00995D] dark:text-[#B1D34B]">
              {userInitials}
            </Type>
          </View>
          <View>
            <Type variant="caption" color="text-ink-500">Bom dia,</Type>
            <Type variant="h2" weight="bold">{userFirstName}</Type>
          </View>
        </View>

        <View className="flex-row gap-2 items-center">
          {isEditMode ? (
            <Pressable
              onPress={() => {
                safeHaptics.notification(Haptics.NotificationFeedbackType.Success);
                setEditMode(false);
              }}
              className="bg-[#00995D] px-4 py-2 rounded-full shadow-md flex-row items-center gap-1.5"
            >
              <AppIcon name="check" size={16} color="#FFFFFF" />
              <Type variant="bodySmall" weight="bold" color="text-white">
                Concluir
              </Type>
            </Pressable>
          ) : (
            <>
              <Pressable
                onPress={() => router.push('/settings')}
                className="w-10 h-10 rounded-full bg-white dark:bg-cardDark items-center justify-center border border-slate-200 dark:border-slate-800 shadow-sm"
              >
                <AppIcon name="bell" size={18} color="#005C40" />
              </Pressable>
              <Pressable
                onPress={() => {
                  safeHaptics.impact(Haptics.ImpactFeedbackStyle.Heavy);
                  toggleEditMode();
                }}
                className="w-10 h-10 rounded-full bg-white dark:bg-cardDark items-center justify-center border border-slate-200 dark:border-slate-800 shadow-sm"
              >
                <AppIcon name="edit" size={18} color="#005C40" />
              </Pressable>
            </>
          )}
        </View>
      </View>

      {/* Main Grid ScrollView */}
      <ScrollView
        contentContainerStyle={{ paddingHorizontal: 24, paddingTop: 8, paddingBottom: 128 }}
        showsVerticalScrollIndicator={false}
      >
        <Type variant="body" color="text-ink-500" className="mb-3">
          Sua saúde em um piscar de olhos
        </Type>

        {/* Sistema Modular de Grid iOS */}
        <ModularGridContainer
          renderWidgetContent={renderWidgetContent}
          onWidgetPress={handleNavigate}
        />
      </ScrollView>
    </SafeAreaView>
  );
}
