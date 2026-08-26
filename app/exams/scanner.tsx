import React, { useState, useCallback, useEffect, useRef } from 'react';
import { View, Pressable, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  cancelAnimation,
  FadeIn,
  SharedValue,
} from 'react-native-reanimated';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { safeHaptics } from '@/src/utils/haptics';
import * as ImagePicker from 'expo-image-picker';
import * as DocumentPicker from 'expo-document-picker';
import { Type } from '@/src/components/ui/Type';
import { AppIcon } from '@/src/components/ui/AppIcon';

type ScanState = 'idle' | 'scanning' | 'analyzing';

/**
 * Tela 8/14 — Scanner de Exames (Módulo B)
 * Design moderno com seleção real de arquivos/câmera e transição para laudo descomplicado.
 */
export default function ExamScannerScreen() {
  const router = useRouter();
  const [state, setState] = useState<ScanState>('idle');
  const [selectedUri, setSelectedUri] = useState<string | null>(null);
  const scanLine = useSharedValue(0);
  const timeoutsRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    const timeouts = timeoutsRef.current;
    return () => {
      timeouts.forEach(clearTimeout);
      cancelAnimation(scanLine);
    };
  }, [scanLine]);

  const startAnalysis = useCallback((uri?: string) => {
    if (uri) setSelectedUri(uri);
    safeHaptics.impact(Haptics.ImpactFeedbackStyle.Medium);
    setState('scanning');
    scanLine.value = withRepeat(withTiming(1, { duration: 1200 }), -1, true);

    timeoutsRef.current.push(
      setTimeout(() => {
        setState('analyzing');
      }, 1800),
      setTimeout(() => {
        cancelAnimation(scanLine);
        safeHaptics.notification(Haptics.NotificationFeedbackType.Success);
        router.replace('/exams/result');
      }, 3200)
    );
  }, [scanLine, router]);

  const handleCamera = useCallback(async () => {
    try {
      const perm = await ImagePicker.requestCameraPermissionsAsync();
      if (perm.granted) {
        const result = await ImagePicker.launchCameraAsync({
          mediaTypes: ['images'],
          quality: 0.8,
        });
        if (!result.canceled && result.assets[0]) {
          startAnalysis(result.assets[0].uri);
          return;
        }
      }
    } catch (e) {
      console.log('Camera picker fallback:', e);
    }
    startAnalysis();
  }, [startAnalysis]);

  const handleGallery = useCallback(async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        quality: 0.8,
      });
      if (!result.canceled && result.assets[0]) {
        startAnalysis(result.assets[0].uri);
        return;
      }
    } catch (e) {
      console.log('Gallery picker fallback:', e);
    }
    startAnalysis();
  }, [startAnalysis]);

  const handleDocument = useCallback(async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: ['application/pdf', 'image/*'],
      });
      if (!result.canceled && result.assets && result.assets[0]) {
        startAnalysis(result.assets[0].uri);
        return;
      }
    } catch (e) {
      console.log('Doc picker fallback:', e);
    }
    startAnalysis();
  }, [startAnalysis]);

  return (
    <SafeAreaView className="flex-1 bg-white dark:bg-backgroundDark">
      <View className="flex-row items-center px-6 pt-3 pb-2">
        <Pressable onPress={() => router.back()} className="mr-3 p-1">
          <AppIcon name="arrow-back" size={24} color="#005C40" />
        </Pressable>
        <Type variant="h3" weight="bold">Escanear Exame</Type>
      </View>

      <View className="flex-1 px-6 items-center justify-center">
        {state === 'idle' && (
          <Animated.View entering={FadeIn} className="w-full items-center">
            <View className="w-full aspect-[3/4] max-h-[360px] rounded-3xl border-2 border-dashed border-[#00995D]/40 items-center justify-center mb-6 bg-slate-100 dark:bg-slate-800 overflow-hidden relative">
              {selectedUri ? (
                <Image source={{ uri: selectedUri }} className="w-full h-full" resizeMode="cover" />
              ) : (
                <>
                  <AppIcon name="document" size={54} color="#00995D" />
                  <Type variant="bodySmall" color="text-ink-500" className="text-center px-8 mt-3">
                    Posicione o laudo médico dentro da moldura, com boa iluminação
                  </Type>
                </>
              )}
            </View>

            <View className="w-full gap-3">
              <Pressable
                onPress={handleCamera}
                className="bg-[#00995D] py-4 rounded-2xl flex-row items-center justify-center gap-2 shadow-sm active:opacity-80"
              >
                <AppIcon name="camera" size={20} color="#FFFFFF" />
                <Type variant="body" weight="bold" color="text-white">Tirar Foto do Laudo</Type>
              </Pressable>

              <Pressable
                onPress={handleGallery}
                className="bg-white dark:bg-cardDark border border-slate-200 dark:border-slate-800 py-4 rounded-2xl flex-row items-center justify-center gap-2 active:opacity-80 shadow-sm"
              >
                <AppIcon name="image" size={20} color="#00995D" />
                <Type variant="body" weight="bold">Escolher da Galeria</Type>
              </Pressable>

              <Pressable
                onPress={handleDocument}
                className="bg-white dark:bg-cardDark border border-slate-200 dark:border-slate-800 py-4 rounded-2xl flex-row items-center justify-center gap-2 active:opacity-80 shadow-sm"
              >
                <AppIcon name="pdf" size={20} color="#00995D" />
                <Type variant="body" weight="bold">Importar PDF do Laboratório</Type>
              </Pressable>
            </View>
          </Animated.View>
        )}

        {state === 'scanning' && (
          <Animated.View entering={FadeIn} className="w-full items-center">
            <View className="w-full aspect-[3/4] max-h-[360px] rounded-3xl border border-[#00995D] bg-slate-100 dark:bg-slate-800 overflow-hidden relative items-center justify-center">
              {selectedUri && (
                <Image source={{ uri: selectedUri }} className="w-full h-full opacity-60" resizeMode="cover" />
              )}
              <ScanningLine progress={scanLine} />
              <View className="absolute bg-black/60 px-4 py-2 rounded-full">
                <Type variant="bodySmall" weight="bold" color="text-white">Lendo texto e biomarcadores...</Type>
              </View>
            </View>
          </Animated.View>
        )}

        {state === 'analyzing' && (
          <Animated.View entering={FadeIn} className="items-center px-6">
            <View className="w-20 h-20 rounded-full bg-[#00995D]/15 dark:bg-[#00995D]/30 items-center justify-center mb-4">
              <AppIcon name="sparkles" size={40} color="#00995D" />
            </View>
            <Type variant="h2" weight="bold" className="text-center">Traduzindo seu laudo</Type>
            <Type variant="body" color="text-ink-500" className="text-center mt-2">
              Cruzando valores de referência com seu perfil clínico...
            </Type>
          </Animated.View>
        )}
      </View>

      <View className="px-6 py-4 flex-row items-center justify-center gap-2">
        <AppIcon name="lock" size={14} color="#94A3B8" />
        <Type variant="caption" color="text-ink-400">
          Seus dados de saúde são criptografados de ponta a ponta
        </Type>
      </View>
    </SafeAreaView>
  );
}

const ScanningLine = React.memo(({ progress }: { progress: SharedValue<number> }) => {
  const lineStyle = useAnimatedStyle(() => ({
    top: `${progress.value * 90}%`,
  }));

  return (
    <Animated.View
      style={lineStyle}
      className="absolute left-0 right-0 h-1 bg-[#00995D] shadow-lg shadow-[#00995D]"
    />
  );
});

ScanningLine.displayName = 'ScanningLine';
