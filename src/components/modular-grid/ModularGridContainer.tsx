import React, { useState, useMemo } from 'react';
import { View, Pressable, useWindowDimensions } from 'react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { safeHaptics } from '@/src/utils/haptics';
import { useModularGridStore } from './useModularGridStore';
import { ModularWidgetCard } from './ModularWidgetCard';
import { getGridMetrics } from './gridMetrics';
import { WidgetItem } from './types';
import { Type } from '../ui/Type';
import { AppIcon } from '../ui/AppIcon';

interface ModularGridContainerProps {
  renderWidgetContent: (widget: WidgetItem) => React.ReactNode;
  onWidgetPress: (widget: WidgetItem) => void;
}

/**
 * Container Modular para a Grade de Widgets do Dashboard.
 * Permite que cards 1x1 (Small) fiquem lado a lado (2 colunas) e cards 2x1/2x2 ocupem a largura inteira.
 */
export const ModularGridContainerComponent: React.FC<ModularGridContainerProps> = ({
  renderWidgetContent,
  onWidgetPress,
}) => {
  const { width: windowWidth } = useWindowDimensions();
  // 48px = 24px paddingHorizontal no ScrollView de cada lado
  const [measuredWidth, setMeasuredWidth] = useState<number>(() => Math.max(0, windowWidth - 48));

  const metrics = useMemo(() => {
    const effectiveWidth = measuredWidth > 0 ? measuredWidth : Math.max(0, windowWidth - 48);
    return getGridMetrics(effectiveWidth, 12);
  }, [measuredWidth, windowWidth]);

  const widgets = useModularGridStore((s) => s.widgets);
  const isEditMode = useModularGridStore((s) => s.isEditMode);
  const setEditMode = useModularGridStore((s) => s.setEditMode);
  const resizeWidget = useModularGridStore((s) => s.resizeWidget);
  const removeWidget = useModularGridStore((s) => s.removeWidget);
  const reorderWidgets = useModularGridStore((s) => s.reorderWidgets);
  const resetToDefault = useModularGridStore((s) => s.resetToDefault);

  const handleDone = React.useCallback(() => {
    safeHaptics.notification(Haptics.NotificationFeedbackType.Success);
    setEditMode(false);
  }, [setEditMode]);

  const handleReset = React.useCallback(() => {
    safeHaptics.impact(Haptics.ImpactFeedbackStyle.Medium);
    resetToDefault();
  }, [resetToDefault]);

  return (
    <View
      className="w-full"
      onLayout={(e) => {
        const layoutWidth = Math.floor(e.nativeEvent.layout.width);
        if (layoutWidth > 0 && Math.abs(layoutWidth - measuredWidth) > 1) {
          setMeasuredWidth(layoutWidth);
        }
      }}
    >
      {/* Banner de Modo de Edição Estilo iOS */}
      {isEditMode && (
        <Animated.View
          entering={FadeIn.duration(200)}
          exiting={FadeOut.duration(150)}
          className="mb-4 bg-slate-900 dark:bg-slate-800 p-3.5 rounded-2xl flex-row items-center justify-between border border-slate-700 shadow-md"
        >
          <View className="flex-row items-center flex-1 mr-2">
            <View className="w-7 h-7 rounded-full bg-[#00995D] items-center justify-center mr-2.5">
              <AppIcon name="edit" size={14} color="#FFFFFF" />
            </View>
            <View className="flex-1">
              <Type variant="caption" weight="bold" color="text-white">
                Personalizando Início
              </Type>
              <Type variant="caption" color="text-slate-300" style={{ fontSize: 11 }}>
                Arraste para mover · Puxe o canto ⤡ para redimensionar
              </Type>
            </View>
          </View>

          <View className="flex-row items-center gap-2">
            <Pressable
              onPress={handleReset}
              className="px-2.5 py-1.5 bg-slate-700/80 rounded-xl border border-slate-600 active:opacity-80"
            >
              <Type variant="caption" weight="medium" color="text-slate-200" style={{ fontSize: 11 }}>
                Restaurar
              </Type>
            </Pressable>

            <Pressable
              onPress={handleDone}
              className="px-3.5 py-1.5 bg-[#00995D] rounded-xl flex-row items-center gap-1 active:opacity-80 shadow-sm"
            >
              <AppIcon name="check" size={13} color="#FFFFFF" />
              <Type variant="caption" weight="bold" color="text-white">
                Concluir
              </Type>
            </Pressable>
          </View>
        </Animated.View>
      )}

      {/* Grade Flexível de Cards Modulares (1x1 lado a lado / 2x1 e 2x2 largura total) */}
      <View
        className="flex-row flex-wrap justify-between"
        style={{ width: metrics.containerWidth }}
      >
        {widgets.map((widget, index) => (
          <ModularWidgetCard
            key={widget.id}
            widget={widget}
            index={index}
            isEditMode={isEditMode}
            metrics={metrics}
            onPress={() => onWidgetPress(widget)}
            onTriggerEditMode={() => setEditMode(true)}
            onResize={resizeWidget}
            onRemove={removeWidget}
            onMove={reorderWidgets}
          >
            {renderWidgetContent(widget)}
          </ModularWidgetCard>
        ))}
      </View>
    </View>
  );
};

export const ModularGridContainer = React.memo(ModularGridContainerComponent);
export default ModularGridContainer;
