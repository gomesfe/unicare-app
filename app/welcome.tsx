import React from 'react';
import { View, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { Type } from '@/src/components/ui/Type';
import { Button } from '@/src/components/ui/Button';
import { Card } from '@/src/components/ui/Card';
import { AppIcon } from '@/src/components/ui/AppIcon';

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-slate-50 dark:bg-backgroundDark">
      <ScrollView contentContainerClassName="px-6 pt-8 pb-10 flex-grow justify-between">
        <Animated.View entering={FadeInDown.duration(400)}>
          <View className="w-16 h-16 rounded-3xl bg-[#00995D] items-center justify-center mb-6 shadow-md shadow-[#00995D]/20">
            <Type variant="h2" weight="bold" color="text-white">UC</Type>
          </View>
          <Type variant="display" weight="bold" className="mb-2">
            Bem-vindo ao UniCare
          </Type>
          <Type variant="body" color="text-ink-500 dark:text-ink-300" className="mb-6">
            A plataforma integrada da Unimed que traduz seus exames, acompanha sua rotina e cuida da sua saúde com inteligência artificial.
          </Type>

          <View className="gap-3">
            <Card delay={100} tint="green" className="flex-row items-center gap-3 rounded-2xl" elevated={false}>
              <View className="w-10 h-10 rounded-2xl bg-white dark:bg-slate-800 items-center justify-center shadow-sm">
                <AppIcon name="document" size={20} color="#00995D" />
              </View>
              <View className="flex-1">
                <Type variant="bodySmall" weight="bold">Laudos médicos descomplicados</Type>
                <Type variant="caption" color="text-ink-500">Tradução instantânea de termos técnicos por IA</Type>
              </View>
            </Card>

            <Card delay={200} tint="peach" className="flex-row items-center gap-3 rounded-2xl" elevated={false}>
              <View className="w-10 h-10 rounded-2xl bg-white dark:bg-slate-800 items-center justify-center shadow-sm">
                <AppIcon name="score" size={20} color="#D97706" />
              </View>
              <View className="flex-1">
                <Type variant="bodySmall" weight="bold">Health Score Preventivo</Type>
                <Type variant="caption" color="text-ink-500">Métricas personalizadas e metas da sua saúde</Type>
              </View>
            </Card>

            <Card delay={300} tint="blue" className="flex-row items-center gap-3 rounded-2xl" elevated={false}>
              <View className="w-10 h-10 rounded-2xl bg-white dark:bg-slate-800 items-center justify-center shadow-sm">
                <AppIcon name="card" size={20} color="#0284C7" />
              </View>
              <View className="flex-1">
                <Type variant="bodySmall" weight="bold">Carteirinha & Telemedicina</Type>
                <Type variant="caption" color="text-ink-500">Pronto atendimento 24h na palma da sua mão</Type>
              </View>
            </Card>
          </View>
        </Animated.View>

        <Animated.View entering={FadeInUp.delay(400)} className="pt-8 gap-3">
          <Button
            label="Começar Agora"
            onPress={() => router.push('/(auth)/login')}
          />
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
}
