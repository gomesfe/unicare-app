import React, { useState } from 'react';
import { View, Text, Pressable, Alert } from 'react-native';
import QRCodeView from './QRCodeView';
import Animated, { useAnimatedStyle, withTiming, useSharedValue } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { safeHaptics } from '@/src/utils/haptics';
import { useTranslation } from 'react-i18next';
import { virtualCardInfo } from '@/src/data/mockData';
import { AppIcon } from '../ui/AppIcon';

export default function UnimedVirtualCard() {
  const { t } = useTranslation();
  const [flipped, setFlipped] = useState(false);
  const [hideDetails, setHideDetails] = useState(false);
  const rotation = useSharedValue(0);

  const handleFlip = () => {
    safeHaptics.impact();
    const nextFlipped = !flipped;
    setFlipped(nextFlipped);
    rotation.value = withTiming(nextFlipped ? 180 : 0, { duration: 400 });
  };

  const togglePrivacy = () => {
    safeHaptics.selection();
    setHideDetails((prev) => !prev);
  };

  const copyNumber = () => {
    safeHaptics.notification(Haptics.NotificationFeedbackType.Success);
    Alert.alert('Copiado!', 'Número da carteirinha copiado para a área de transferência.');
  };

  const frontStyle = useAnimatedStyle(() => ({
    transform: [{ rotateY: `${rotation.value}deg` }],
    opacity: rotation.value > 90 ? 0 : 1,
  }));

  const backStyle = useAnimatedStyle(() => ({
    transform: [{ rotateY: `${rotation.value - 180}deg` }],
    opacity: rotation.value > 90 ? 1 : 0,
  }));

  const maskedCardNumber = hideDetails 
    ? '0184 •••• •••• 9201' 
    : virtualCardInfo.cardNumber;

  return (
    <View className="items-center justify-center w-full my-3">
      {/* Privacy Control Bar */}
      <View className="flex-row items-center justify-between w-full mb-3 px-1">
        <Pressable 
          onPress={togglePrivacy}
          className="flex-row items-center gap-1.5 bg-[#F4FBF7] dark:bg-[#16241D] px-3 py-1.5 rounded-full border border-[#00995D]/20 active:opacity-70"
        >
          <AppIcon name="lock" size={13} color="#005C40" />
          <Text className="text-xs font-bold text-[#005C40] dark:text-[#B1D34B] font-inter">
            {hideDetails ? 'Mostrar Dados' : 'Ocultar Privacidade'}
          </Text>
        </Pressable>

        <View className="flex-row items-center gap-1">
          <View className="w-2 h-2 rounded-full bg-[#00995D]" />
          <Text className="text-[11px] font-bold text-gray-500 font-inter">
            Disponível Offline
          </Text>
        </View>
      </View>

      {/* Card 3D Flip */}
      <Pressable onPress={handleFlip} className="w-full h-56 items-center justify-center relative">
        <Animated.View className="w-full h-full bg-[#00995D] dark:bg-[#005C40] rounded-3xl p-6 shadow-xl relative overflow-hidden border border-white/20" style={frontStyle}>
          <View className="flex-row items-center justify-between">
            <Text className="text-white font-bold text-lg tracking-wider font-inter">
              UNIMED UNICARE
            </Text>
            <Text className="text-[#B1D34B] font-bold text-xs uppercase font-inter">
              Nacional
            </Text>
          </View>

          <Text className="text-white/80 text-[10px] uppercase tracking-wider font-inter mt-4">Beneficiário</Text>
          <Text className="text-white font-bold text-lg font-inter mb-2" numberOfLines={1}>
            {virtualCardInfo.holderName}
          </Text>

          <Text className="text-white/80 text-[10px] uppercase tracking-wider font-inter">Número da Carteirinha</Text>
          <Text className="text-white font-bold text-base font-mono tracking-widest mt-0.5">
            {maskedCardNumber}
          </Text>

          <View className="flex-row justify-between items-end mt-auto">
            <View>
              <Text className="text-white/80 text-[10px] uppercase tracking-wider font-inter">Plano</Text>
              <Text className="text-white font-bold text-xs font-inter">{virtualCardInfo.planName}</Text>
            </View>
            <View>
              <Text className="text-white/80 text-[10px] uppercase tracking-wider font-inter">Validade</Text>
              <Text className="text-white font-bold text-xs font-inter">{virtualCardInfo.validUntil}</Text>
            </View>
          </View>
        </Animated.View>

        <Animated.View className="w-full h-full bg-white dark:bg-[#16241D] rounded-3xl p-5 shadow-xl items-center justify-center border border-gray-200 dark:border-gray-700 absolute top-0 left-0 right-0 bottom-0" style={backStyle}>
          <QRCodeView value={virtualCardInfo.qrCodeData} size={130} />
          <Text className="text-xs font-bold text-gray-600 dark:text-gray-400 mt-2 font-inter">
            Apresente este QR Code no atendimento
          </Text>
          <Text className="text-[10px] text-gray-400 font-inter mt-0.5">
            Toque novamente para virar o cartão
          </Text>
        </Animated.View>
      </Pressable>

      <Pressable 
        onPress={copyNumber} 
        className="mt-4 bg-[#00995D]/10 active:bg-[#00995D]/20 px-5 py-2.5 rounded-full flex-row items-center gap-2 border border-[#00995D]/30"
      >
        <AppIcon name="document" size={14} color="#005C40" />
        <Text className="text-[#005C40] dark:text-[#B1D34B] font-bold text-xs font-inter">
          Copiar número da carteirinha
        </Text>
      </Pressable>
    </View>
  );
}
