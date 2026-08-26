import React, { useState, useCallback, memo } from 'react';
import { SafeAreaView, ScrollView, View, Text, Pressable, Modal, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { safeHaptics } from '@/src/utils/haptics';
import { useTranslation } from 'react-i18next';
import { Card } from '@/src/components/ui/Card';
import { Button } from '@/src/components/ui/Button';
import { Type } from '@/src/components/ui/Type';
import InputField from '@/src/components/ui/InputField';
import { AppIcon } from '@/src/components/ui/AppIcon';
import { Medication } from '@/src/data/mockData';

const MedicationCard = memo(({ med, onToggle }: { med: Medication; onToggle: (id: string) => void }) => {
  return (
    <Card className={`mb-3 flex-row items-center rounded-2xl border ${med.takenToday ? 'border-[#00995D]/30 bg-slate-100/80 dark:bg-slate-800/80' : 'border-slate-200 dark:border-slate-800'}`}>
      <View className="flex-1">
        <Type variant="h3" weight="bold" className={med.takenToday ? 'text-[#00995D] line-through' : 'text-ink-900 dark:text-white'}>
          {med.name}
        </Type>
        <Type variant="bodySmall" color="text-ink-500">
          {med.dosage} • {med.reminderTime}
        </Type>
        <Type variant="caption" color="text-ink-400" className="mt-1">
          {med.mealTiming === 'before' ? 'Antes da refeição' : med.mealTiming === 'after' ? 'Após a refeição' : 'Durante a refeição'}
        </Type>
      </View>
      <Pressable 
        onPress={() => {
          safeHaptics.light();
          onToggle(med.id);
        }}
        className={`w-10 h-10 rounded-full items-center justify-center border-2 active:opacity-75 ${med.takenToday ? 'bg-[#00995D] border-[#00995D]' : 'border-slate-300 dark:border-slate-600'}`}
      >
        {med.takenToday && <AppIcon name="check" size={18} color="#FFFFFF" />}
      </Pressable>
    </Card>
  );
});

MedicationCard.displayName = 'MedicationCard';

const AddMedicationSheet = memo(({
  visible,
  onClose,
  onAdd,
}: {
  visible: boolean;
  onClose: () => void;
  onAdd: (med: Medication) => void;
}) => {
  const [name, setName] = useState('');
  const [dosage, setDosage] = useState('');
  const [time, setTime] = useState('08:00');

  const handleSave = () => {
    if (!name.trim()) {
      Alert.alert('Campo Obrigatório', 'Por favor, informe o nome do medicamento.');
      return;
    }
    safeHaptics.success();
    onAdd({
      id: Date.now().toString(),
      name: name.trim(),
      dosage: dosage.trim() || '1 comprimido',
      reminderTime: time.trim() || '08:00',
      mealTiming: 'after',
      takenToday: false,
      daysOfWeek: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'],
      reminderEnabled: true,
      icon: 'pill',
    });
    setName('');
    setDosage('');
    setTime('08:00');
    onClose();
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View className="flex-1 justify-end bg-black/50">
        <View className="bg-white dark:bg-cardDark rounded-t-3xl p-6 h-3/4">
          <View className="flex-row justify-between items-center mb-6">
            <Type variant="h2" weight="bold">Novo Medicamento</Type>
            <Pressable onPress={onClose} className="p-1 active:opacity-70"><AppIcon name="close" size={22} color="#64748B" /></Pressable>
          </View>
          <ScrollView showsVerticalScrollIndicator={false}>
            <InputField label="Nome do medicamento" placeholder="Ex: Losartana" value={name} onChangeText={setName} className="mb-4" />
            <InputField label="Dosagem" placeholder="Ex: 50mg" value={dosage} onChangeText={setDosage} className="mb-4" />
            <InputField label="Horário" placeholder="Ex: 08:00" value={time} onChangeText={setTime} className="mb-8" />
            <Button variant="primary" fullWidth onPress={handleSave} label="Adicionar Medicamento" />
            <View className="h-10" />
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
});

AddMedicationSheet.displayName = 'AddMedicationSheet';

export default function MedicationsScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  
  const [meds, setMeds] = useState<Medication[]>([]);
  const [showAddSheet, setShowAddSheet] = useState(false);

  const toggleMed = useCallback((id: string) => {
    setMeds((prev) => prev.map((m) => m.id === id ? { ...m, takenToday: !m.takenToday } : m));
  }, []);

  const handleAddMedication = useCallback((newMed: Medication) => {
    setMeds((prev) => [newMed, ...prev]);
  }, []);

  const openAddSheet = useCallback(() => {
    safeHaptics.light();
    setShowAddSheet(true);
  }, []);

  const closeAddSheet = useCallback(() => {
    setShowAddSheet(false);
  }, []);

  return (
    <SafeAreaView className="flex-1 bg-slate-50 dark:bg-backgroundDark">
      <View className="flex-row items-center px-6 py-4">
        <Pressable onPress={() => router.back()} className="w-10 h-10 bg-white dark:bg-cardDark rounded-full items-center justify-center mr-3 border border-slate-200 dark:border-slate-700 shadow-sm active:opacity-70">
          <AppIcon name="arrow-back" size={20} color="#005C40" />
        </Pressable>
        <View>
          <Type variant="h2" weight="bold">{t('medications.title', { defaultValue: 'Medicamentos' })}</Type>
          <Type variant="caption" color="text-ink-500">{t('medications.subtitle', { defaultValue: 'Acompanhe seus horários diários' })}</Type>
        </View>
      </View>

      <ScrollView className="px-6 pt-2" showsVerticalScrollIndicator={false}>
        {meds.length === 0 ? (
          <View className="items-center py-12 px-4">
            <View className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 items-center justify-center mb-4 border border-slate-200 dark:border-slate-700">
              <AppIcon name="pill" size={32} color="#00995D" />
            </View>
            <Type variant="h3" weight="bold" className="text-center mb-1">
              Nenhum medicamento cadastrado
            </Type>
            <Type variant="bodySmall" color="text-ink-500" className="text-center mb-6 max-w-[260px]">
              Cadastre suas medicações contínuas ou temporárias para receber lembretes no horário certo.
            </Type>
            <Pressable
              onPress={openAddSheet}
              className="bg-[#00995D] px-6 py-3 rounded-full flex-row items-center gap-2 shadow-sm active:opacity-80"
            >
              <AppIcon name="add" size={18} color="#FFFFFF" />
              <Text className="text-white font-bold text-sm">Adicionar Medicamento</Text>
            </Pressable>
          </View>
        ) : (
          <>
            <Type variant="h3" weight="bold" className="mb-3 mt-2">{t('medications.todaySection', { defaultValue: 'Hoje' })}</Type>
            {meds.map((med) => (
              <MedicationCard key={med.id} med={med} onToggle={toggleMed} />
            ))}

            <Type variant="h3" weight="bold" className="mb-3 mt-6">{t('medications.allSection', { defaultValue: 'Todos os Medicamentos' })}</Type>
            {meds.map((med) => (
              <MedicationCard key={`all-${med.id}`} med={med} onToggle={toggleMed} />
            ))}
          </>
        )}
        
        <View className="h-28" />
      </ScrollView>

      <View className="absolute bottom-8 right-6">
        <Pressable 
          onPress={openAddSheet}
          className="bg-[#00995D] flex-row items-center px-6 py-4 rounded-full shadow-lg shadow-[#00995D]/30 active:opacity-80"
          style={{ elevation: 5 }}
        >
          <AppIcon name="add" size={22} color="#FFFFFF" />
          <Text className="text-white font-bold text-base ml-2">Adicionar Medicamento</Text>
        </Pressable>
      </View>

      <AddMedicationSheet
        visible={showAddSheet}
        onClose={closeAddSheet}
        onAdd={handleAddMedication}
      />
    </SafeAreaView>
  );
}
