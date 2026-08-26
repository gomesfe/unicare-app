import React, { useState, useCallback, memo } from 'react';
import { View, ScrollView, Pressable, Modal, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FlipInEasyY } from 'react-native-reanimated';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { safeHaptics } from '@/src/utils/haptics';
import { Type } from '@/src/components/ui/Type';
import { Card } from '@/src/components/ui/Card';
import { Button } from '@/src/components/ui/Button';
import { AppIcon } from '@/src/components/ui/AppIcon';
import { useAppStore } from '@/src/theme/useAppStore';

interface NetworkPlace {
  name: string;
  type: string;
  distance: string;
  phone: string;
}

const NETWORK: NetworkPlace[] = [
  { name: 'Hospital Unimed Central', type: 'Pronto-Socorro & Internação 24h', distance: '1.2 km', phone: '(11) 3456-7890' },
  { name: 'Clínica Vida Plena Unimed', type: 'Clínica geral, cardiologia e pediatria', distance: '2.4 km', phone: '(11) 3456-7891' },
  { name: 'Laboratório Unimed Analisa+', type: 'Coleta e análises clínicas', distance: '3.1 km', phone: '(11) 3456-7892' },
];

const NetworkItemCard = memo(({
  item,
  onPress,
}: {
  item: NetworkPlace;
  onPress: (place: NetworkPlace) => void;
}) => {
  return (
    <Pressable onPress={() => onPress(item)} className="active:opacity-80">
      <Card delay={0} className="flex-row items-center justify-between mb-2.5">
        <View className="flex-1 pr-2">
          <Type weight="medium">{item.name}</Type>
          <Type variant="caption" color="text-ink-500">{item.type}</Type>
        </View>
        <View className="bg-[#E6F5EF] dark:bg-[#0A4A35] px-2.5 py-1 rounded-full">
          <Type variant="caption" weight="semibold" color="text-[#00995D] dark:text-[#B1D34B]">
            {item.distance}
          </Type>
        </View>
      </Card>
    </Pressable>
  );
});

NetworkItemCard.displayName = 'NetworkItemCard';

/**
 * Tela 13/14 — Carteirinha Virtual & Telemedicina 24h (Módulo D)
 * Otimizada com componentes memoizados e handlers desacoplados.
 */
export default function CardTelemedicineScreen() {
  const router = useRouter();
  const user = useAppStore((s) => s.user);
  const [revealed, setRevealed] = useState(false);
  const [inCall, setInCall] = useState(false);
  const [micMuted, setMicMuted] = useState(false);
  const [cameraOff, setCameraOff] = useState(false);

  const holderName = user?.name || 'BENEFICIÁRIO UNIMED';
  const cardNumber = user?.unimedCardNumber || '0 054 8291 002399 0';

  const toggleReveal = useCallback(() => {
    safeHaptics.impact();
    setRevealed((r) => !r);
  }, []);

  const startCall = useCallback(() => {
    safeHaptics.notification(Haptics.NotificationFeedbackType.Success);
    setInCall(true);
  }, []);

  const handlePlacePress = useCallback((place: NetworkPlace) => {
    safeHaptics.impact();
    Alert.alert(place.name, `${place.type}\nEndereço e Contato: ${place.phone}`);
  }, []);

  const handleAddToWallet = useCallback(() => {
    safeHaptics.notification(Haptics.NotificationFeedbackType.Success);
    Alert.alert('Carteira Digital', 'Carteirinha Unimed adicionada com sucesso à sua carteira digital!');
  }, []);

  return (
    <SafeAreaView className="flex-1 bg-slate-50 dark:bg-backgroundDark">
      <View className="flex-row items-center px-6 pt-3 pb-2">
        <Pressable onPress={() => router.back()} className="mr-3 p-1 active:opacity-70">
          <AppIcon name="arrow-back" size={24} color="#005C40" />
        </Pressable>
        <Type variant="h3" weight="bold">Carteirinha & Telemedicina</Type>
      </View>

      <ScrollView contentContainerClassName="px-6 pt-2 pb-12" showsVerticalScrollIndicator={false}>
        {/* Cartão Virtual Unimed */}
        <Animated.View entering={FlipInEasyY.duration(500)}>
          <LinearGradient
            colors={['#123E77', '#1E5AA8']}
            style={{ borderRadius: 24, padding: 22, minHeight: 190 }}
            className="shadow-lg shadow-trust-700/20 relative"
          >
            <View className="flex-row justify-between items-start">
              <Type variant="h2" weight="bold" color="text-white">unimed</Type>
              <Pressable
                onPress={toggleReveal}
                className="w-9 h-9 rounded-full bg-white/20 items-center justify-center active:opacity-75"
              >
                <AppIcon name={revealed ? 'eye-off' : 'eye'} size={18} color="#FFFFFF" />
              </Pressable>
            </View>

            <View className="mt-5">
              <Type variant="caption" color="text-white/70">Titular</Type>
              <Type variant="h3" weight="bold" color="text-white">{holderName}</Type>
            </View>

            <View className="flex-row justify-between mt-4">
              <View>
                <Type variant="caption" color="text-white/70">Nº da carteirinha</Type>
                <Type variant="body" weight="semibold" color="text-white">
                  {revealed ? cardNumber : '•••• •••• •••• 8291'}
                </Type>
              </View>
              <View>
                <Type variant="caption" color="text-white/70">Validade</Type>
                <Type variant="body" weight="semibold" color="text-white">12/2028</Type>
              </View>
            </View>

            <View className="absolute right-5 bottom-5 w-14 h-14 bg-white rounded-xl items-center justify-center shadow-sm">
              <AppIcon name="qr-code" size={30} color="#1E293B" />
            </View>
          </LinearGradient>
        </Animated.View>

        <View className="mt-3.5">
          <Button
            label="Adicionar à Apple / Google Wallet"
            variant="secondary"
            onPress={handleAddToWallet}
          />
        </View>

        {/* Telemedicina 24h */}
        <Type variant="h3" weight="bold" className="mt-8 mb-3">Telemedicina Unimed 24h</Type>
        <Pressable onPress={startCall} className="active:opacity-85">
          <Card delay={0} className="bg-[#00995D] mb-3 shadow-md shadow-[#00995D]/20">
            <View className="flex-row items-center justify-between">
              <View className="flex-1 pr-3">
                <Type weight="bold" color="text-white" className="mb-1">Pronto-Atendimento Online 24h</Type>
                <Type variant="bodySmall" color="text-white/90">
                  Clínico geral disponível agora • Tempo médio de espera: 2 min
                </Type>
              </View>
              <View className="w-12 h-12 rounded-full bg-white/20 items-center justify-center">
                <AppIcon name="videocam" size={24} color="#FFFFFF" />
              </View>
            </View>
          </Card>
        </Pressable>

        <Card delay={0} className="mb-6">
          <Type weight="semibold" className="mb-1">Próxima consulta agendada</Type>
          <Type variant="bodySmall" color="text-ink-500" className="mb-3">
            Dra. Ana Ferreira · Cardiologia · Amanhã às 14h30
          </Type>
          <Button
            label="Entrar na sala de vídeo"
            variant="secondary"
            onPress={startCall}
          />
        </Card>

        {/* Rede Credenciada */}
        <Type variant="h3" weight="bold" className="mb-3">Rede credenciada próxima</Type>
        {NETWORK.map((n) => (
          <NetworkItemCard
            key={n.name}
            item={n}
            onPress={handlePlacePress}
          />
        ))}
      </ScrollView>

      {/* Modal Interativo de Chamada de Telemedicina */}
      <Modal visible={inCall} animationType="slide" transparent>
        <SafeAreaView className="flex-1 bg-ink-900 justify-between p-6">
          <View className="flex-row justify-between items-center pt-2">
            <View>
              <Type variant="h3" weight="bold" color="text-white">Telemedicina Unimed</Type>
              <Type variant="caption" color="text-[#B1D34B]">Conexão segura criptografada (TLS 1.3)</Type>
            </View>
            <View className="bg-danger-500 px-3 py-1 rounded-full flex-row items-center gap-1.5">
              <View className="w-2 h-2 rounded-full bg-white" />
              <Type variant="caption" weight="bold" color="text-white">04:12</Type>
            </View>
          </View>

          {/* Área Central / Vídeo do Médico */}
          <View className="items-center justify-center my-auto">
            <View className="w-32 h-32 rounded-full bg-[#00995D]/20 border-4 border-[#00995D] items-center justify-center mb-4">
              <AppIcon name="doctor" size={54} color="#00995D" />
            </View>
            <Type variant="h2" weight="bold" color="text-white">Dra. Ana Ferreira</Type>
            <Type variant="body" color="text-ink-300">CRM 148920-SP · Clínica Geral</Type>
            <Type variant="caption" color="text-brand-400" className="mt-2 text-center px-4">
              {`"Olá${user?.firstName ? `, ${user.firstName}` : ''}! Estou revisando seus exames e pronto para orientar seu cuidado."`}
            </Type>
          </View>

          {/* Miniatura do Usuário */}
          <View className="absolute right-6 top-24 w-24 h-32 rounded-2xl bg-ink-800 border-2 border-ink-700 items-center justify-center shadow-lg">
            {cameraOff ? (
              <Type variant="caption" color="text-ink-400">Câmera off</Type>
            ) : (
              <AppIcon name="profile" size={32} color="#94A3B8" />
            )}
          </View>

          {/* Controles da Chamada */}
          <View className="flex-row justify-center items-center gap-6 pb-6">
            <Pressable
              onPress={() => {
                safeHaptics.impact();
                setMicMuted((m) => !m);
              }}
              className={`w-14 h-14 rounded-full items-center justify-center active:opacity-75 ${
                micMuted ? 'bg-danger-500' : 'bg-ink-700'
              }`}
            >
              <AppIcon name={micMuted ? 'mic-off' : 'mic'} size={24} color="#FFFFFF" />
            </Pressable>

            <Pressable
              onPress={() => {
                safeHaptics.impact();
                setCameraOff((c) => !c);
              }}
              className={`w-14 h-14 rounded-full items-center justify-center active:opacity-75 ${
                cameraOff ? 'bg-danger-500' : 'bg-ink-700'
              }`}
            >
              <AppIcon name={cameraOff ? 'videocam-off' : 'videocam'} size={24} color="#FFFFFF" />
            </Pressable>

            <Pressable
              onPress={() => {
                safeHaptics.notification(Haptics.NotificationFeedbackType.Warning);
                setInCall(false);
              }}
              className="w-16 h-16 rounded-full bg-danger-500 items-center justify-center shadow-lg active:opacity-80"
            >
              <AppIcon name="call-end" size={26} color="#FFFFFF" />
            </Pressable>
          </View>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
}
