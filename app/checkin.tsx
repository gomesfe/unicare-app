import React, { useState } from 'react';
import { View, Pressable, TextInput, ScrollView } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
  FadeIn,
} from 'react-native-reanimated';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { Type } from '@/src/components/ui/Type';
import { Button } from '@/src/components/ui/Button';
import { AppIcon, IconName } from '@/src/components/ui/AppIcon';

const MOODS: { icon: IconName; label: string }[] = [
  { icon: 'mood-1', label: 'Muito mal' },
  { icon: 'mood-2', label: 'Mal' },
  { icon: 'mood-3', label: 'Neutro' },
  { icon: 'mood-4', label: 'Bem' },
  { icon: 'mood-5', label: 'Excelente' },
];

const SYMPTOMS = ['Dor de cabeça', 'Cansaço', 'Dor muscular', 'Ansiedade', 'Insônia', 'Sem sintomas'];
const SEVERE_SYMPTOMS = ['Dor no peito', 'Falta de ar'];

/**
 * Tela 11/14 — Anamnese Esporádica / Check-in Rápido (Módulo C)
 * Design moderno e responsivo com fundo neutro e integração direta à telemedicina.
 */
export default function QuickCheckinModal() {
  const router = useRouter();
  const [mood, setMood] = useState<number | null>(3);
  const [symptoms, setSymptoms] = useState<string[]>([]);
  const [notes, setNotes] = useState('');
  const translateY = useSharedValue(400);

  React.useEffect(() => {
    translateY.value = withSpring(0, { damping: 18, stiffness: 160 });
  }, []);

  const close = () => {
    translateY.value = withTiming(400, { duration: 220 });
    setTimeout(() => {
      router.back();
    }, 220);
  };

  const toggleSymptom = (s: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSymptoms((prev) =>
      prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]
    );
  };

  const hasSevere = symptoms.some((s) => SEVERE_SYMPTOMS.includes(s));

  const handleSubmit = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    if (hasSevere) {
      router.push('/card');
    } else {
      router.back();
    }
  };

  const sheetStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <View className="flex-1 justify-end">
      <Animated.View entering={FadeIn} className="absolute inset-0 bg-black/50">
        <Pressable className="flex-1" onPress={close} />
      </Animated.View>

      <Animated.View style={sheetStyle} className="bg-white dark:bg-cardDark rounded-t-3xl px-6 pt-3 pb-10 shadow-xl max-h-[85%]">
        <View className="w-12 h-1.5 bg-slate-300 dark:bg-slate-700 rounded-full self-center mb-5" />

        <ScrollView showsVerticalScrollIndicator={false}>
          <Type variant="h2" weight="bold" className="mb-1">Como você está se sentindo hoje?</Type>
          <Type variant="bodySmall" color="text-ink-500" className="mb-5">Leva só alguns segundos</Type>

          {/* Seletor de humor com ícones vetoriais */}
          <View className="flex-row justify-between mb-6">
            {MOODS.map((m, i) => (
              <Pressable
                key={i}
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  setMood(i);
                }}
                className={`w-14 h-14 py-2 px-1 rounded-2xl items-center justify-center ${
                  mood === i
                    ? 'bg-slate-100 dark:bg-slate-800 border-2 border-[#00995D] shadow-sm'
                    : 'bg-slate-50 dark:bg-slate-800/50'
                }`}
              >
                <AppIcon
                  name={m.icon}
                  size={26}
                  color={mood === i ? '#00995D' : '#64748B'}
                />
              </Pressable>
            ))}
          </View>

          <Type variant="bodySmall" weight="semibold" color="text-ink-700 dark:text-ink-300" className="mb-2.5">
            Sintomas atuais
          </Type>
          <View className="flex-row flex-wrap gap-2 mb-4">
            {[...SYMPTOMS, ...SEVERE_SYMPTOMS].map((s) => {
              const isSevere = SEVERE_SYMPTOMS.includes(s);
              const isSelected = symptoms.includes(s);
              return (
                <Pressable
                  key={s}
                  onPress={() => toggleSymptom(s)}
                  className={`px-3.5 py-2 rounded-full border flex-row items-center gap-1.5 ${
                    isSelected
                      ? isSevere
                        ? 'bg-danger-500 border-danger-500'
                        : 'bg-[#00995D] border-[#00995D]'
                      : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {isSevere && (
                    <AppIcon name="warning" size={13} color={isSelected ? '#FFFFFF' : '#EF4444'} />
                  )}
                  <Type
                    variant="caption"
                    weight="medium"
                    color={
                      isSelected
                        ? 'text-white'
                        : isSevere
                        ? 'text-danger-600'
                        : 'text-ink-700 dark:text-ink-300'
                    }
                  >
                    {s}
                  </Type>
                </Pressable>
              );
            })}
          </View>

          {hasSevere && (
            <Animated.View entering={FadeIn} className="bg-danger-100 dark:bg-danger-900/40 border border-danger-500/30 rounded-2xl p-4 mb-4 flex-row gap-3 items-center">
              <AppIcon name="alert" size={24} color="#EF4444" />
              <Type variant="bodySmall" color="text-danger-700 dark:text-danger-300" className="flex-1">
                Esse sintoma pode necessitar de atendimento imediato. Recomendamos conectar-se agora com a telemedicina Unimed 24h.
              </Type>
            </Animated.View>
          )}

          <TextInput
            placeholder="Quer contar mais alguma coisa? (opcional)"
            placeholderTextColor="#9AA2A9"
            value={notes}
            onChangeText={setNotes}
            className="border border-slate-200 dark:border-slate-700 rounded-2xl px-4 py-3 text-ink-900 dark:text-white bg-slate-50 dark:bg-slate-800 mb-4"
            multiline
            style={{ minHeight: 70, textAlignVertical: 'top', fontSize: 14 }}
          />

          <View className="gap-2">
            <Button
              label={hasSevere ? 'Buscar atendimento 24h agora' : 'Enviar check-in'}
              variant={hasSevere ? 'danger' : 'primary'}
              onPress={handleSubmit}
            />
            <Button label="Agora não" variant="ghost" onPress={close} />
          </View>
        </ScrollView>
      </Animated.View>
    </View>
  );
}
