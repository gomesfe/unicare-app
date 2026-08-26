import React, { useState, useCallback, memo } from 'react';
import { View, ScrollView, Pressable, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { safeHaptics } from '@/src/utils/haptics';
import { Type } from '@/src/components/ui/Type';
import { Card, CardTint } from '@/src/components/ui/Card';
import { Button } from '@/src/components/ui/Button';
import { AppIcon, IconName } from '@/src/components/ui/AppIcon';

interface Challenge {
  id: string;
  title: string;
  progress: number;
  reward: number;
  deadline: string;
  tint: CardTint;
  icon: IconName;
}

interface Badge {
  icon: IconName;
  label: string;
  unlocked: boolean;
  tint: CardTint;
}

interface Reward {
  id: string;
  title: string;
  cost: number;
  coupon: string;
  tint: CardTint;
  icon: IconName;
}

const INITIAL_CHALLENGES: Challenge[] = [
  { id: '1', title: '7 dias de sono regular', progress: 0.7, reward: 50, deadline: '3 dias restantes', tint: 'peach', icon: 'sleep' },
  { id: '2', title: '2L de água por dia', progress: 0.8, reward: 30, deadline: 'Hoje', tint: 'blue', icon: 'water' },
  { id: '3', title: '5.000 passos diários', progress: 0.4, reward: 40, deadline: '5 dias restantes', tint: 'green', icon: 'footsteps' },
  { id: '4', title: 'Alimentação equilibrada', progress: 0.9, reward: 45, deadline: '2 dias restantes', tint: 'pink', icon: 'food' },
];

const BADGES: Badge[] = [
  { icon: 'medal', label: 'Primeira semana', unlocked: true, tint: 'peach' },
  { icon: 'water', label: 'Hidratação', unlocked: true, tint: 'blue' },
  { icon: 'footsteps', label: 'Ativo', unlocked: true, tint: 'green' },
  { icon: 'moon', label: 'Zen', unlocked: false, tint: 'purple' },
  { icon: 'food', label: 'Nutrição', unlocked: false, tint: 'pink' },
  { icon: 'heart-pulse', label: 'Coração forte', unlocked: false, tint: 'orange' },
];

const INITIAL_REWARDS: Reward[] = [
  { id: 'r1', title: '20% off em farmácia parceira', cost: 100, coupon: 'UNIFARMA20', tint: 'green', icon: 'pill' },
  { id: 'r2', title: 'Day-off em academia credenciada', cost: 250, coupon: 'FITUNIMED', tint: 'blue', icon: 'fitness' },
  { id: 'r3', title: 'Desconto no Plano Odonto', cost: 400, coupon: 'ODONTO30', tint: 'purple', icon: 'hospital' },
];

const ChallengeCardItem = memo(({
  challenge,
  onPress,
}: {
  challenge: Challenge;
  onPress: (id: string) => void;
}) => {
  return (
    <Pressable onPress={() => onPress(challenge.id)} className="active:opacity-80">
      <Card tint={challenge.tint} className="rounded-3xl p-4 justify-between" style={{ width: 220, height: 140 }}>
        <View className="flex-row justify-between items-start">
          <Type variant="bodySmall" weight="bold" className="flex-1 pr-2">{challenge.title}</Type>
          <View className="w-7 h-7 rounded-full bg-white/80 dark:bg-ink-800 items-center justify-center shadow-sm">
            <AppIcon name={challenge.icon} size={15} color="#005C40" />
          </View>
        </View>

        <View>
          <View className="h-2 bg-black/10 dark:bg-white/10 rounded-full overflow-hidden mb-2">
            <View className="h-full bg-[#00995D] rounded-full" style={{ width: `${challenge.progress * 100}%` }} />
          </View>
          <View className="flex-row justify-between items-center">
            <Type variant="caption" color="text-[#00995D] dark:text-[#B1D34B]" weight="bold">
              +{challenge.reward} UniPoints
            </Type>
            <Type variant="caption" color="text-ink-500">
              {challenge.progress >= 1 ? '✓ Concluído' : challenge.deadline}
            </Type>
          </View>
        </View>
      </Card>
    </Pressable>
  );
});

ChallengeCardItem.displayName = 'ChallengeCardItem';

const BadgeCardItem = memo(({ badge }: { badge: Badge }) => {
  return (
    <Card
      tint={badge.unlocked ? badge.tint : 'white'}
      className="items-center py-4 rounded-3xl"
      style={{ width: '31%' }}
      elevated={badge.unlocked}
    >
      <View style={{ opacity: badge.unlocked ? 1 : 0.3 }}>
        <AppIcon name={badge.icon} size={28} color="#005C40" />
      </View>
      <Type
        variant="caption"
        weight="bold"
        color={badge.unlocked ? 'text-ink-900 dark:text-white' : 'text-ink-400'}
        className="text-center mt-2"
        numberOfLines={1}
      >
        {badge.label}
      </Type>
    </Card>
  );
});

BadgeCardItem.displayName = 'BadgeCardItem';

const RewardCardItem = memo(({
  reward,
  canBuy,
  onRedeem,
}: {
  reward: Reward;
  canBuy: boolean;
  onRedeem: (r: Reward) => void;
}) => {
  return (
    <Card tint={reward.tint} className="flex-row items-center justify-between mb-3 rounded-3xl p-4">
      <View className="flex-row items-center gap-3 flex-1 pr-2">
        <View className="w-10 h-10 rounded-full bg-white/80 dark:bg-ink-800 items-center justify-center shadow-sm">
          <AppIcon name={reward.icon} size={20} color="#005C40" />
        </View>
        <View className="flex-1">
          <Type weight="bold" className="mb-0.5">{reward.title}</Type>
          <Type variant="caption" color="text-[#00995D] dark:text-[#B1D34B]" weight="bold">
            {reward.cost} UniPoints
          </Type>
        </View>
      </View>
      <View style={{ width: 105 }}>
        <Button
          label={canBuy ? 'Resgatar' : `${reward.cost} pts`}
          variant={canBuy ? 'primary' : 'secondary'}
          onPress={() => onRedeem(reward)}
        />
      </View>
    </Card>
  );
});

RewardCardItem.displayName = 'RewardCardItem';

/**
 * Tela 8/14 — Desafios e Gamificação (Módulo B)
 * Otimizada com subcomponentes memoizados e useCallback.
 */
export default function ChallengesScreen() {
  const router = useRouter();
  const [points, setPoints] = useState(340);
  const [challenges, setChallenges] = useState(INITIAL_CHALLENGES);
  const [rewards] = useState(INITIAL_REWARDS);

  const handleRedeem = useCallback((reward: Reward) => {
    if (points >= reward.cost) {
      safeHaptics.success();
      setPoints((p) => p - reward.cost);
      Alert.alert(
        'Recompensa Resgatada!',
        `Você resgatou "${reward.title}".\n\nSeu cupom: ${reward.coupon}\nApresente na rede credenciada parceira.`
      );
    } else {
      safeHaptics.warning();
      Alert.alert('Pontos Insuficientes', `Você precisa de ${reward.cost} UniPoints para este resgate.`);
    }
  }, [points]);

  const advanceChallenge = useCallback((id: string) => {
    safeHaptics.light();
    setChallenges((prev) =>
      prev.map((c) => {
        if (c.id === id) {
          const newProg = Math.min(1, c.progress + 0.2);
          if (newProg >= 1 && c.progress < 1) {
            setPoints((p) => p + c.reward);
            Alert.alert('Desafio Concluído!', `Parabéns! Você ganhou +${c.reward} UniPoints.`);
          }
          return { ...c, progress: newProg };
        }
        return c;
      })
    );
  }, []);

  return (
    <SafeAreaView className="flex-1 bg-slate-50 dark:bg-backgroundDark">
      <View className="flex-row items-center justify-between px-6 pt-3 pb-2">
        <View className="flex-row items-center">
          <Pressable onPress={() => router.back()} className="mr-3 p-1 active:opacity-70">
            <AppIcon name="arrow-back" size={24} color="#005C40" />
          </Pressable>
          <Type variant="h3" weight="bold">Desafios & Prêmios</Type>
        </View>
        <View className="bg-[#00995D] px-3.5 py-1.5 rounded-full flex-row items-center gap-1.5 shadow-sm">
          <AppIcon name="star" size={14} color="#FFFFFF" />
          <Type variant="bodySmall" weight="bold" color="text-white">{points} pts</Type>
        </View>
      </View>

      <ScrollView contentContainerClassName="px-6 pt-2 pb-28" showsVerticalScrollIndicator={false}>
        {/* Carrossel de Desafios em Cards Pastéis */}
        <Type variant="h3" weight="bold" className="mb-3">Desafios Ativos</Type>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerClassName="gap-3 pb-2">
          {challenges.map((c) => (
            <ChallengeCardItem
              key={c.id}
              challenge={c}
              onPress={advanceChallenge}
            />
          ))}
        </ScrollView>

        {/* Conquistas e Badges em Cards Pastéis */}
        <Type variant="h3" weight="bold" className="mt-6 mb-3">Conquistas & Badges</Type>
        <View className="flex-row flex-wrap gap-2.5">
          {BADGES.map((b) => (
            <BadgeCardItem
              key={b.label}
              badge={b}
            />
          ))}
        </View>

        {/* Recompensas Unimed */}
        <Type variant="h3" weight="bold" className="mt-6 mb-3">Recompensas Unimed</Type>
        {rewards.map((r) => (
          <RewardCardItem
            key={r.id}
            reward={r}
            canBuy={points >= r.cost}
            onRedeem={handleRedeem}
          />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
