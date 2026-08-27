import React, { useEffect } from 'react';
import { View, Text, Pressable } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
  cancelAnimation,
} from 'react-native-reanimated';
import { useTranslation } from 'react-i18next';
import { safeHaptics } from '@/src/utils/haptics';

interface ExamDropzoneProps {
  onSelectImage: () => void;
  onSelectPdf: () => void;
  isUploading?: boolean;
  progress?: number;
}

export default function ExamDropzone({
  onSelectImage,
  onSelectPdf,
  isUploading,
  progress = 0,
}: ExamDropzoneProps) {
  const { t } = useTranslation();
  const scale = useSharedValue(1);

  useEffect(() => {
    scale.value = withRepeat(
      withSequence(
        withTiming(1.1, { duration: 1000 }),
        withTiming(1, { duration: 1000 })
      ),
      -1,
      true
    );
    return () => cancelAnimation(scale);
  }, [scale]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
    };
  });

  const handlePressImage = () => {
    safeHaptics.impact();
    onSelectImage();
  };

  const handlePressPdf = () => {
    safeHaptics.impact();
    onSelectPdf();
  };

  return (
    <View className="rounded-3xl border-2 border-dashed border-primary/40 bg-primary/5 dark:bg-cardDark p-8 items-center justify-center">
      <Animated.View style={animatedStyle} className="mb-4">
        <Text className="text-4xl">📷</Text>
      </Animated.View>
      <Text className="text-xl font-bold text-primaryDark dark:text-white mb-2 text-center">
        {t('exams.dropzoneTitle', 'Upload Exam')}
      </Text>
      <Text className="text-sm text-gray-500 dark:text-gray-400 text-center mb-6">
        {t('exams.dropzoneSubtitle', 'Select an image or PDF file')}
      </Text>

      {isUploading ? (
        <View className="w-full items-center">
          <View className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden mb-2">
            <View
              className="h-full bg-primary rounded-full"
              style={{ width: `${progress * 100}%` }}
            />
          </View>
          <Text className="text-sm font-semibold text-primary dark:text-primaryLight">
            Analisando com IA...
          </Text>
        </View>
      ) : (
        <View className="flex-row gap-4 w-full justify-center">
          <Pressable
            onPress={handlePressImage}
            className="flex-1 bg-primary py-3 rounded-2xl items-center justify-center"
          >
            <Text className="text-white font-bold">Tirar Foto 📷</Text>
          </Pressable>
          <Pressable
            onPress={handlePressPdf}
            className="flex-1 border-2 border-primary py-3 rounded-2xl items-center justify-center"
          >
            <Text className="text-primary font-bold">Enviar PDF 📄</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}
