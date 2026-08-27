import React, { useEffect } from 'react';
import { View, Pressable } from 'react-native';
import { GestureDetector, Gesture } from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
  withSpring,
  cancelAnimation,
  runOnJS,
  LinearTransition,
  FadeIn,
  FadeOut,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { safeHaptics } from '@/src/utils/haptics';
import { WidgetItem, WidgetSize, GridMetrics } from './types';
import { getWidgetDimensions, calculateSnapSize } from './gridMetrics';
import { CardTint } from '../ui/Card';
import { AppIcon, IconName } from '../ui/AppIcon';
import { Type } from '../ui/Type';

interface ModularWidgetCardProps {
  widget: WidgetItem;
  index: number;
  isEditMode: boolean;
  metrics: GridMetrics;
  onPress: () => void;
  onTriggerEditMode: () => void;
  onResize: (id: string, newSize: WidgetSize) => void;
  onRemove: (id: string) => void;
  onMove: (fromIndex: number, toIndex: number) => void;
  children: React.ReactNode;
}

/**
 * Preenchimento sólido em tom pastel, sem borda — a cor por si só separa o
 * card do fundo, como nos widgets de referência (flat, "floating").
 */
const TINT_STYLES: Record<CardTint, { light: string; dark: string; border: string; darkBorder: string }> = {
  white: { light: 'bg-white', dark: 'dark:bg-cardDark', border: 'border-transparent', darkBorder: 'dark:border-transparent' },
  green: { light: 'bg-emerald-100', dark: 'dark:bg-emerald-950', border: 'border-transparent', darkBorder: 'dark:border-transparent' },
  peach: { light: 'bg-orange-100', dark: 'dark:bg-orange-950', border: 'border-transparent', darkBorder: 'dark:border-transparent' },
  blue: { light: 'bg-sky-100', dark: 'dark:bg-sky-950', border: 'border-transparent', darkBorder: 'dark:border-transparent' },
  pink: { light: 'bg-pink-100', dark: 'dark:bg-pink-950', border: 'border-transparent', darkBorder: 'dark:border-transparent' },
  purple: { light: 'bg-purple-100', dark: 'dark:bg-purple-950', border: 'border-transparent', darkBorder: 'dark:border-transparent' },
  orange: { light: 'bg-amber-100', dark: 'dark:bg-amber-950', border: 'border-transparent', darkBorder: 'dark:border-transparent' },
};

/**
 * Componente Base de Card Modular no estilo iOS Home Screen.
 * Suporta:
 * 1. Long press para disparar Edit Mode com Haptics
 * 2. Animação de Jiggle contínua no Edit Mode
 * 3. Pan Gesture de Redimensionamento no canto inferior direito com Snap to Grid em Worklets nativos
 * 4. Pan Gesture de Arraste e Reordenação com Layout Transitions
 * 5. Botão de exclusão animado
 */
export const ModularWidgetCardComponent: React.FC<ModularWidgetCardProps> = ({
  widget,
  index,
  isEditMode,
  metrics,
  onPress,
  onTriggerEditMode,
  onResize,
  onRemove,
  onMove,
  children,
}) => {
  const { id, size, tint } = widget;
  const initialDimensions = getWidgetDimensions(size, metrics);

  // Animação de Jiggle (iOS Wobble)
  const rotation = useSharedValue(0);
  const transX = useSharedValue(0);
  const transY = useSharedValue(0);
  const scale = useSharedValue(1);
  const zIndex = useSharedValue(1);

  // Redimensionamento interativo por arrasto no canto
  const isResizing = useSharedValue(false);
  const dragWidth = useSharedValue(initialDimensions.width);
  const dragHeight = useSharedValue(initialDimensions.height);
  const startWidth = useSharedValue(initialDimensions.width);
  const startHeight = useSharedValue(initialDimensions.height);

  // Sincroniza dimensões padrão ao alterar tamanho
  useEffect(() => {
    const dims = getWidgetDimensions(size, metrics);
    dragWidth.value = withSpring(dims.width, { damping: 18, stiffness: 140 });
    dragHeight.value = withSpring(dims.height, { damping: 18, stiffness: 140 });
  }, [size, metrics, dragWidth, dragHeight]);

  // Efeito Jiggle no Modo de Edição
  useEffect(() => {
    if (isEditMode) {
      // Cria defasagem de fase para simular a oscilação natural do iOS
      const phase = (index % 3) * 35;
      const angle = (index % 2 === 0 ? 1 : -1) * 1.35;
      const xOffset = (index % 2 === 0 ? 0.6 : -0.6);

      const timeout = setTimeout(() => {
        rotation.value = withRepeat(
          withSequence(
            withTiming(angle, { duration: 120 }),
            withTiming(-angle, { duration: 120 })
          ),
          -1,
          true
        );
        transX.value = withRepeat(
          withSequence(
            withTiming(xOffset, { duration: 110 }),
            withTiming(-xOffset, { duration: 110 })
          ),
          -1,
          true
        );
      }, phase);

      return () => {
        clearTimeout(timeout);
        cancelAnimation(rotation);
        cancelAnimation(transX);
      };
    } else {
      cancelAnimation(rotation);
      cancelAnimation(transX);
      rotation.value = withTiming(0, { duration: 140 });
      transX.value = withTiming(0, { duration: 140 });
    }
  }, [isEditMode, index, rotation, transX]);

  const triggerHaptic = (type: 'medium' | 'heavy' | 'selection') => {
    if (type === 'heavy') safeHaptics.impact(Haptics.ImpactFeedbackStyle.Heavy);
    else if (type === 'medium') safeHaptics.impact(Haptics.ImpactFeedbackStyle.Medium);
    else safeHaptics.selection();
  };

  // 1. Long Press Gesture para ativar o Edit Mode
  const longPressGesture = Gesture.LongPress()
    .minDuration(350)
    .onStart(() => {
      'worklet';
      if (!isEditMode) {
        runOnJS(triggerHaptic)('heavy');
        runOnJS(onTriggerEditMode)();
      }
    });

  // 2. Tap Gesture normal quando fora do Edit Mode
  const tapGesture = Gesture.Tap().onEnd(() => {
    'worklet';
    if (!isEditMode) {
      runOnJS(onPress)();
    }
  });

  // 3. Pan Gesture de Arraste e Reordenação (ativo no Edit Mode)
  const dragGesture = Gesture.Pan()
    .enabled(isEditMode)
    .onStart(() => {
      'worklet';
      scale.value = withSpring(1.04, { damping: 14 });
      zIndex.value = 999;
      runOnJS(triggerHaptic)('medium');
    })
    .onUpdate((event) => {
      'worklet';
      transX.value = event.translationX;
      transY.value = event.translationY;
    })
    .onEnd((event) => {
      'worklet';
      scale.value = withSpring(1, { damping: 16 });
      zIndex.value = 1;

      // Se arrastou significativamente para cima ou para baixo, dispara reordenação
      const thresholdY = 60;
      if (event.translationY > thresholdY) {
        runOnJS(onMove)(index, index + 1);
        runOnJS(triggerHaptic)('selection');
      } else if (event.translationY < -thresholdY) {
        runOnJS(onMove)(index, index - 1);
        runOnJS(triggerHaptic)('selection');
      }

      transX.value = withSpring(0, { damping: 18 });
      transY.value = withSpring(0, { damping: 18 });
    });

  // 4. Pan Gesture no Canto Inferior Direito para Redimensionamento (Snap to Grid)
  const resizeGesture = Gesture.Pan()
    .enabled(isEditMode)
    .onStart(() => {
      'worklet';
      isResizing.value = true;
      startWidth.value = dragWidth.value;
      startHeight.value = dragHeight.value;
      runOnJS(triggerHaptic)('medium');
    })
    .onUpdate((event) => {
      'worklet';
      const newW = Math.max(
        metrics.columnWidth,
        Math.min(metrics.containerWidth, startWidth.value + event.translationX)
      );
      const newH = Math.max(
        metrics.mediumHeight,
        Math.min(metrics.largeHeight * 1.05, startHeight.value + event.translationY)
      );
      dragWidth.value = newW;
      dragHeight.value = newH;
    })
    .onEnd(() => {
      'worklet';
      isResizing.value = false;
      const snappedSize = calculateSnapSize(dragWidth.value, dragHeight.value, metrics);
      const finalDims = getWidgetDimensions(snappedSize, metrics);

      dragWidth.value = withSpring(finalDims.width, { damping: 16 });
      dragHeight.value = withSpring(finalDims.height, { damping: 16 });

      runOnJS(triggerHaptic)('heavy');
      runOnJS(onResize)(id, snappedSize);
    });

  // Estilo Animado Principal do Card
  const cardAnimatedStyle = useAnimatedStyle(() => {
    return {
      width: dragWidth.value,
      height: dragHeight.value,
      zIndex: zIndex.value,
      transform: [
        { translateX: transX.value },
        { translateY: transY.value },
        { rotate: `${rotation.value}deg` },
        { scale: scale.value },
      ],
    };
  });

  const tintStyle = TINT_STYLES[tint] || TINT_STYLES.white;
  const isSmall = size === 'small';
  const iconBadgeClass = tint === 'white' ? 'bg-slate-100 dark:bg-white/10' : 'bg-white/90 dark:bg-white/10';

  const combinedCardGesture = Gesture.Race(
    dragGesture,
    longPressGesture,
    tapGesture
  );

  return (
    <Animated.View
      layout={LinearTransition.springify().damping(18).stiffness(140)}
      style={{
        width: isSmall ? metrics.columnWidth : metrics.containerWidth,
        marginBottom: metrics.gap,
      }}
      className="relative"
    >
      <Animated.View style={cardAnimatedStyle}>
        <GestureDetector gesture={combinedCardGesture}>
          <View
            className={`flex-1 rounded-3xl p-4 border overflow-hidden justify-between ${
              isEditMode
                ? 'border-dashed border-2 border-[#00995D]/50 shadow-md'
                : `border ${tintStyle.border} ${tintStyle.darkBorder} shadow-md shadow-black/5`
            } ${tintStyle.light} ${tintStyle.dark}`}
          >
            {/* Header do Widget */}
            <View className="flex-row items-center justify-between pb-1.5">
              <View className="flex-row items-center flex-1 pr-2">
                <View className={`w-7 h-7 rounded-full ${iconBadgeClass} items-center justify-center mr-2 shadow-sm shadow-black/5`}>
                  <AppIcon name={(widget.icon as IconName) || 'heart'} size={14} color="#005C40" />
                </View>
                <Type
                  variant="caption"
                  weight="bold"
                  color="text-ink-700 dark:text-ink-300"
                  numberOfLines={1}
                  className="flex-1 uppercase tracking-wider"
                  style={{ fontSize: isSmall ? 10 : 11 }}
                >
                  {widget.title}
                </Type>
              </View>

              {/* Badge de tamanho + alça de mover, visíveis só no Edit Mode */}
              {isEditMode && (
                <View className="flex-row items-center gap-1.5">
                  <View className="bg-ink-900/80 dark:bg-white/80 px-2 py-0.5 rounded-full">
                    <Type
                      variant="caption"
                      weight="bold"
                      color="text-white dark:text-ink-900"
                      style={{ fontSize: 9 }}
                    >
                      {size === 'small' ? '1x1' : size === 'medium' ? '2x1' : '2x2'}
                    </Type>
                  </View>
                  <View className="w-6 h-6 rounded-full bg-slate-800/90 dark:bg-slate-700/90 items-center justify-center">
                    <AppIcon name="move" size={12} color="#FFFFFF" />
                  </View>
                </View>
              )}
            </View>

            {/* Conteúdo Dinâmico do Widget */}
            <View className="flex-1 justify-center py-1">{children}</View>
          </View>
        </GestureDetector>
      </Animated.View>

      {/* Botão de Excluir Widget (Estilo iOS no canto superior esquerdo) */}
      {isEditMode && (
        <Animated.View
          entering={FadeIn.duration(180)}
          exiting={FadeOut.duration(120)}
          className="absolute -top-2 -left-2 z-50"
        >
          <Pressable
            onPress={() => {
              triggerHaptic('heavy');
              onRemove(id);
            }}
            className="w-7 h-7 rounded-full bg-slate-800 dark:bg-slate-700 items-center justify-center border-2 border-white shadow-md"
          >
            <AppIcon name="close" size={13} color="#FFFFFF" />
          </Pressable>
        </Animated.View>
      )}

      {/* Alça de Redimensionamento por Arrasto (Snap to Grid no canto inferior direito) */}
      {isEditMode && (
        <Animated.View
          entering={FadeIn.duration(180)}
          exiting={FadeOut.duration(120)}
          className="absolute -bottom-1.5 -right-1.5 z-50"
        >
          <GestureDetector gesture={resizeGesture}>
            <View className="w-8 h-8 rounded-full bg-[#00995D] items-center justify-center border-2 border-white shadow-lg">
              <AppIcon name="resize" size={14} color="#FFFFFF" />
            </View>
          </GestureDetector>
        </Animated.View>
      )}
    </Animated.View>
  );
};

export const ModularWidgetCard = React.memo(ModularWidgetCardComponent);
export default ModularWidgetCard;
