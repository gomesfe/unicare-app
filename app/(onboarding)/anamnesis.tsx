import React, { useState, useRef } from 'react';
import { View, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  FadeInRight,
} from 'react-native-reanimated';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { safeHaptics } from '@/src/utils/haptics';
import { Type } from '@/src/components/ui/Type';
import { Button } from '@/src/components/ui/Button';
import { AppIcon } from '@/src/components/ui/AppIcon';
import { useAppStore } from '@/src/theme/useAppStore';

const STEPS = [
  'Dados Básicos',
  'Gênero',
  'Condições de Saúde',
  'Medicações & Alergias',
  'Hábitos de Vida',
];

const GENDER_OPTIONS = [
  'Mulher cisgênero',
  'Homem cisgênero',
  'Mulher transgênero',
  'Homem transgênero',
  'Não-binário / Outro',
  'Prefiro não informar',
];

const CHRONIC_OPTIONS = [
  'Hipertensão',
  'Diabetes',
  'Colesterol elevado',
  'Asma / Bronquite',
  'Cardiopatia',
  'Tireoide',
  'Depressão / Ansiedade',
  'Nenhuma condição diagnosticada',
];

/**
 * Tela de Anamnese Inicial estruturada de forma inclusiva e respeitosa:
 * - Gênero inclusivo (Cisgênero, Transgênero, Não-binário, etc.)
 * - Histórico clínico, medicações contínuas, alergias e hábitos de vida
 */
export default function AnamnesisScreen() {
  const router = useRouter();
  const completeOnboarding = useAppStore((s) => s.completeOnboarding);
  const user = useAppStore((s) => s.user);
  const setUser = useAppStore((s) => s.setUser);
  const [step, setStep] = useState(0);

  // Form State
  const [fullName, setFullName] = useState(user?.name || '');
  const [birthDate, setBirthDate] = useState('');
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');

  const [gender, setGender] = useState('');

  const [chronicConditions, setChronicConditions] = useState<string[]>([]);
  const [customCondition, setCustomCondition] = useState('');

  const [hasMedications, setHasMedications] = useState<'sim' | 'nao'>('nao');
  const [medicationsText, setMedicationsText] = useState('');
  const [hasAllergies, setHasAllergies] = useState<'sim' | 'nao'>('nao');
  const [allergiesText, setAllergiesText] = useState('');

  const [sleepHours, setSleepHours] = useState('');
  const [physicalActivity, setPhysicalActivity] = useState('');
  const [smoking, setSmoking] = useState('');
  const [familyHistory, setFamilyHistory] = useState('');

  const progress = useSharedValue(1 / STEPS.length);

  const formatBirthDate = React.useCallback((text: string) => {
    const raw = text.replace(/\D/g, '').slice(0, 8);
    if (raw.length <= 2) return raw;
    if (raw.length <= 4) return `${raw.slice(0, 2)}/${raw.slice(2)}`;
    return `${raw.slice(0, 2)}/${raw.slice(2, 4)}/${raw.slice(4)}`;
  }, []);

  const handleFinish = React.useCallback(() => {
    safeHaptics.notification(Haptics.NotificationFeedbackType.Success);
    if (fullName.trim()) {
      setUser({
        name: fullName.trim(),
        firstName: fullName.trim().split(' ')[0],
      });
    }
    completeOnboarding();
    router.replace('/(tabs)/home');
  }, [fullName, setUser, completeOnboarding, router]);

  const goNext = React.useCallback(() => {
    safeHaptics.impact();
    if (step < STEPS.length - 1) {
      const next = step + 1;
      setStep(next);
      progress.value = withTiming((next + 1) / STEPS.length, { duration: 250 });
    } else {
      handleFinish();
    }
  }, [step, progress, handleFinish]);

  const goBack = React.useCallback(() => {
    safeHaptics.impact();
    if (step > 0) {
      const prev = step - 1;
      setStep(prev);
      progress.value = withTiming((prev + 1) / STEPS.length, { duration: 250 });
    } else {
      router.back();
    }
  }, [step, progress, router]);

  const toggleCondition = React.useCallback((c: string) => {
    safeHaptics.impact();
    if (c === 'Nenhuma condição diagnosticada') {
      setChronicConditions(['Nenhuma condição diagnosticada']);
      return;
    }
    setChronicConditions((prev) => {
      const filtered = prev.filter((x) => x !== 'Nenhuma condição diagnosticada');
      return filtered.includes(c) ? filtered.filter((x) => x !== c) : [...filtered, c];
    });
  }, []);

  const progressStyle = useAnimatedStyle(() => ({
    width: `${progress.value * 100}%`,
  }));

  const isOptionalStep = step === 4;

  return (
    <SafeAreaView className="flex-1 bg-slate-50 dark:bg-backgroundDark">
      {/* Top Header & Progress */}
      <View className="px-6 pt-3 pb-2">
        <View className="flex-row justify-between items-center mb-3">
          <TouchableOpacity activeOpacity={0.7} onPress={goBack} className="flex-row items-center gap-1 p-1">
            <AppIcon name="arrow-back" size={18} color="#005C40" />
            <Type color="text-[#005C40]" weight="bold">Voltar</Type>
          </TouchableOpacity>
          <Type variant="caption" color="text-[#00995D] dark:text-[#B1D34B]" weight="bold">
            {STEPS[step]} ({step + 1}/{STEPS.length})
          </Type>
        </View>
        <View className="h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
          <Animated.View style={progressStyle} className="h-full bg-[#00995D] rounded-full" />
        </View>
      </View>

      {/* Main Form Content */}
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingHorizontal: 24, paddingTop: 16, paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <Animated.View key={step} entering={FadeInRight.duration(220)}>
          {/* STEP 1: DADOS BÁSICOS & FÍSICOS */}
          {step === 0 && (
            <StepShell
              title="Dados básicos de saúde"
              subtitle="Essas informações são usadas para calcular corretamente suas faixas de referência clínica."
            >
              <FormInput label="Nome completo *" value={fullName} onChangeText={setFullName} placeholder="Seu nome completo" />
              <FormInput label="Data de nascimento *" value={birthDate} onChangeText={(t) => setBirthDate(formatBirthDate(t))} placeholder="DD/MM/AAAA" keyboardType="numeric" maxLength={10} />
              <View className="flex-row gap-3">
                <View className="flex-1">
                  <FormInput label="Altura (cm) *" value={height} onChangeText={setHeight} placeholder="170" keyboardType="numeric" maxLength={3} />
                </View>
                <View className="flex-1">
                  <FormInput label="Peso (kg) *" value={weight} onChangeText={setWeight} placeholder="70" keyboardType="numeric" maxLength={3} />
                </View>
              </View>
            </StepShell>
          )}

          {/* STEP 2: GÊNERO */}
          {step === 1 && (
            <StepShell
              title="Como você se identifica?"
              subtitle="Selecione o gênero com o qual você se identifica para personalizar seu acompanhamento."
            >
              <View className="gap-2.5">
                {GENDER_OPTIONS.map((opt) => (
                  <SelectCard
                    key={opt}
                    label={opt}
                    selected={gender === opt}
                    onPress={() => {
                      safeHaptics.impact();
                      setGender(opt);
                    }}
                  />
                ))}
              </View>
            </StepShell>
          )}

          {/* STEP 3: CONDIÇÕES DE SAÚDE */}
          {step === 2 && (
            <StepShell
              title="Histórico e condições de saúde"
              subtitle="Possui alguma condição médica diagnosticada atualmente? Selecione todas que se aplicam."
            >
              <View className="flex-row flex-wrap gap-2 mb-4">
                {CHRONIC_OPTIONS.map((c) => (
                  <Chip
                    key={c}
                    label={c}
                    active={chronicConditions.includes(c)}
                    onPress={() => toggleCondition(c)}
                  />
                ))}
              </View>
              <FormInput
                label="Outra condição (opcional)"
                value={customCondition}
                onChangeText={setCustomCondition}
                placeholder="Ex: Rinite alérgica, Gastrite..."
              />
            </StepShell>
          )}

          {/* STEP 4: MEDICAÇÕES & ALERGIAS */}
          {step === 3 && (
            <StepShell
              title="Medicações e Alergias"
              subtitle="Informações essenciais para cruzamento com alertas da IA e telemedicina."
            >
              <Type variant="bodySmall" weight="bold" className="mb-2">Faz uso de medicação contínua?</Type>
              <View className="flex-row gap-3 mb-3">
                <Chip label="Não uso" active={hasMedications === 'nao'} onPress={() => setHasMedications('nao')} />
                <Chip label="Sim, tomo medicação" active={hasMedications === 'sim'} onPress={() => setHasMedications('sim')} />
              </View>
              {hasMedications === 'sim' && (
                <FormInput
                  label="Quais medicamentos e dosagem?"
                  value={medicationsText}
                  onChangeText={setMedicationsText}
                  placeholder="Ex: Losartana 50mg pela manhã"
                  multiline
                />
              )}

              <Type variant="bodySmall" weight="bold" className="mb-2 mt-4">Possui alergias conhecidas?</Type>
              <View className="flex-row gap-3 mb-3">
                <Chip label="Nenhuma alergia" active={hasAllergies === 'nao'} onPress={() => setHasAllergies('nao')} />
                <Chip label="Sim, tenho alergia" active={hasAllergies === 'sim'} onPress={() => setHasAllergies('sim')} />
              </View>
              {hasAllergies === 'sim' && (
                <FormInput
                  label="Quais alergias? (Medicamentos, alimentos...)"
                  value={allergiesText}
                  onChangeText={setAllergiesText}
                  placeholder="Ex: Dipirona, Penicilina, Frutos do mar"
                  multiline
                />
              )}
            </StepShell>
          )}

          {/* STEP 5: HÁBITOS DE VIDA */}
          {step === 4 && (
            <StepShell
              title="Hábitos e Histórico Familiar"
              subtitle="Sem julgamentos — buscamos apenas apoiar seu estilo de vida com metas realistas."
            >
              <FormInput label="Média de horas de sono por noite" value={sleepHours} onChangeText={setSleepHours} placeholder="7" keyboardType="numeric" />
              <FormInput label="Frequência de atividade física" value={physicalActivity} onChangeText={setPhysicalActivity} placeholder="Ex: 3x na semana" />
              <FormInput label="Tabagismo" value={smoking} onChangeText={setSmoking} placeholder="Nunca fumei / Ex-fumante / Fumante" />
              <FormInput
                label="Histórico familiar relevante (opcional)"
                value={familyHistory}
                onChangeText={setFamilyHistory}
                placeholder="Ex: Histórico de diabetes na família materna"
                multiline
              />
            </StepShell>
          )}
        </Animated.View>
      </ScrollView>

      {/* Bottom Navigation */}
      <View className="px-6 pb-6 pt-3 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-backgroundDark gap-2">
        <Button
          label={step === STEPS.length - 1 ? 'Concluir Anamnese' : 'Avançar'}
          onPress={goNext}
        />
        {isOptionalStep && (
          <Button label="Pular esta etapa" variant="ghost" onPress={goNext} />
        )}
      </View>
    </SafeAreaView>
  );
}

function StepShell({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <View>
      <Type variant="h2" weight="bold" className="mb-1">{title}</Type>
      <Type variant="body" color="text-ink-500" className="mb-5">{subtitle}</Type>
      <View className="gap-3.5">{children}</View>
    </View>
  );
}

function FormInput({
  label,
  multiline,
  ...props
}: { label: string; multiline?: boolean } & React.ComponentProps<typeof TextInput>) {
  const inputRef = useRef<TextInput>(null);

  return (
    <View>
      <Type variant="bodySmall" weight="medium" color="text-ink-700 dark:text-ink-300" className="mb-1.5">
        {label}
      </Type>
      <TouchableOpacity
        activeOpacity={1}
        onPress={() => inputRef.current?.focus()}
        className="border border-slate-200 dark:border-slate-700 rounded-2xl px-4 bg-white dark:bg-cardDark"
        style={{
          minHeight: multiline ? 80 : 52,
          justifyContent: multiline ? 'flex-start' : 'center',
        }}
      >
        <TextInput
          ref={inputRef}
          placeholderTextColor="#9AA2A9"
          multiline={multiline}
          className="text-ink-900 dark:text-white"
          style={{
            fontSize: 15,
            paddingVertical: multiline ? 12 : 8,
            height: multiline ? undefined : 48,
          }}
          {...props}
        />
      </TouchableOpacity>
    </View>
  );
}

function SelectCard({ label, selected, onPress }: { label: string; selected: boolean; onPress: () => void }) {
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={onPress}
      className={`p-4 rounded-2xl border-2 flex-row items-center justify-between ${
        selected
          ? 'border-[#00995D] bg-white dark:bg-cardDark shadow-sm'
          : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-cardDark'
      }`}
    >
      <Type weight={selected ? 'bold' : 'regular'}>{label}</Type>
      <View
        className={`w-5 h-5 rounded-full border-2 items-center justify-center ${
          selected ? 'border-[#00995D] bg-[#00995D]' : 'border-slate-300 dark:border-slate-600'
        }`}
      >
        {selected && <View className="w-2 h-2 bg-white rounded-full" />}
      </View>
    </TouchableOpacity>
  );
}

function Chip({ label, active, onPress }: { label: string; active: boolean; onPress: () => void }) {
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={onPress}
      className={`px-4 py-2.5 rounded-full border ${
        active
          ? 'bg-[#00995D] border-[#00995D]'
          : 'bg-white dark:bg-cardDark border-slate-200 dark:border-slate-700'
      }`}
    >
      <Type
        variant="bodySmall"
        weight={active ? 'bold' : 'medium'}
        color={active ? 'text-white' : 'text-ink-700 dark:text-ink-300'}
      >
        {label}
      </Type>
    </TouchableOpacity>
  );
}
