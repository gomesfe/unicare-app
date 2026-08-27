import React, { memo } from 'react';
import { Modal, Pressable, View } from 'react-native';
import Animated, { FadeIn, FadeOut, SlideInDown, SlideOutDown } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

export interface BottomSheetProps {
  visible: boolean;
  onClose: () => void;
  children: React.ReactNode;
  /** Mostra a alcinha de arraste no topo do sheet (apenas visual) */
  showHandle?: boolean;
  className?: string;
}

/**
 * Bottom sheet padrão do app — base para todo modal que sobe da parte de
 * baixo da tela (edição, confirmação, formulários rápidos, seleção).
 */
export const BottomSheetComponent: React.FC<BottomSheetProps> = ({
  visible,
  onClose,
  children,
  showHandle = true,
  className = '',
}) => {
  if (!visible) return null;

  return (
    <Modal visible={visible} transparent animationType="none" onRequestClose={onClose} statusBarTranslucent>
      <View className="flex-1 justify-end">
        <Animated.View entering={FadeIn.duration(200)} exiting={FadeOut.duration(150)} className="absolute inset-0">
          <Pressable className="flex-1 bg-black/40" onPress={onClose} accessibilityLabel="Fechar" />
        </Animated.View>

        <Animated.View
          entering={SlideInDown.springify().damping(22).stiffness(220)}
          exiting={SlideOutDown.duration(200)}
        >
          <SafeAreaView
            edges={['bottom']}
            className={`bg-white dark:bg-[#1C1C1E] rounded-t-[28px] px-6 pt-3 pb-6 shadow-2xl ${className}`}
          >
            {showHandle && (
              <View className="items-center pb-3">
                <View className="w-10 h-1.5 rounded-pill bg-slate-300 dark:bg-slate-600" />
              </View>
            )}
            {children}
          </SafeAreaView>
        </Animated.View>
      </View>
    </Modal>
  );
};

export const BottomSheet = memo(BottomSheetComponent);
export default BottomSheet;
