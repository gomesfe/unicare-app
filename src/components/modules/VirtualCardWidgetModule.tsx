import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { AppIcon } from '../ui/AppIcon';
import { useAppStore } from '@/src/theme/useAppStore';

export const VirtualCardWidgetModule: React.FC = () => {
  const router = useRouter();
  const user = useAppStore((s) => s.user);

  const holderName = user?.name ? user.name.toUpperCase() : 'BENEFICIÁRIO UNIMED';
  const cardNumber = user?.unimedCardNumber || '0 054 8291 0023 9910 0';

  return (
    <View className="flex-1 justify-between bg-[#005C40] p-3.5 rounded-2xl border border-[#00995D]">
      <View className="flex-row justify-between items-center">
        <View>
          <Text className="text-xs font-bold text-[#B1D34B] font-inter">{user?.planName || 'Unimed Nacional'}</Text>
          <Text className="text-sm font-bold text-white font-inter">{holderName}</Text>
        </View>
        <AppIcon name="card" size={24} color="#FFFFFF" />
      </View>

      <Text className="text-xs text-gray-200 font-mono tracking-widest my-1">
        {cardNumber}
      </Text>

      <Pressable
        onPress={() => router.push('/card')}
        className="bg-white/20 active:bg-white/30 py-1.5 px-3 rounded-full items-center flex-row gap-1 self-start"
      >
        <Text className="text-xs font-bold text-white font-inter">
          Abrir Carteirinha com QR Code
        </Text>
        <AppIcon name="chevron-right" size={14} color="#FFFFFF" />
      </Pressable>
    </View>
  );
};
