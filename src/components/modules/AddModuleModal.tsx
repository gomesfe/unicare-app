import React from 'react';
import { View, Text, Modal, Pressable, ScrollView } from 'react-native';
import { useDashboard } from '@/src/contexts/DashboardContext';
import { AppIcon, IconName } from '@/src/components/ui/AppIcon';
import * as Haptics from 'expo-haptics';
import { safeHaptics } from '@/src/utils/haptics';

interface AddModuleModalProps {
  visible: boolean;
  onClose: () => void;
}

export const AddModuleModal: React.FC<AddModuleModalProps> = ({ visible, onClose }) => {
  const { modules, addModule } = useDashboard();
  const disabledModules = modules.filter((m) => !m.enabled);

  const handleAdd = (id: string) => {
    safeHaptics.notification(Haptics.NotificationFeedbackType.Success);
    addModule(id);
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View className="flex-1 justify-end bg-black/50">
        <View className="bg-white dark:bg-[#16241D] rounded-t-3xl p-6 border-t border-gray-200 dark:border-gray-800 max-h-[70%]">
          <View className="flex-row justify-between items-center mb-4 pb-2 border-b border-gray-100 dark:border-gray-800">
            <View>
              <Text className="text-xl font-bold text-[#005C40] dark:text-white font-inter">
                Adicionar Módulos 🧩
              </Text>
              <Text className="text-xs text-gray-500 font-inter">
                Escolha componentes para adicionar à sua tela inicial
              </Text>
            </View>
            <Pressable onPress={onClose} className="p-2 bg-gray-100 dark:bg-gray-800 rounded-full">
              <Text className="text-base font-bold text-gray-600 dark:text-gray-300">✕</Text>
            </Pressable>
          </View>

          <ScrollView className="space-y-3">
            {disabledModules.length === 0 ? (
              <View className="py-8 items-center justify-center">
                <Text className="text-4xl mb-2">🎉</Text>
                <Text className="text-base font-bold text-[#005C40] dark:text-white text-center font-inter">
                  Todos os módulos já estão ativos!
                </Text>
                <Text className="text-xs text-gray-500 text-center mt-1 font-inter">
                  Você pode redimensionar ou reordenar os módulos existentes na tela inicial.
                </Text>
              </View>
            ) : (
              disabledModules.map((item) => (
                <View
                  key={item.id}
                  className="flex-row items-center justify-between p-4 bg-[#F4FBF7] dark:bg-[#1A2B23] rounded-2xl border border-gray-200 dark:border-gray-700"
                >
                  <View className="flex-row items-center flex-1 mr-3">
                    <View className="w-10 h-10 rounded-full bg-[#00995D]/15 items-center justify-center mr-3 border border-[#00995D]/30">
                      <AppIcon name={(item.icon as IconName) || 'heart'} size={20} color="#005C40" />
                    </View>
                    <View className="flex-1">
                      <Text className="text-sm font-bold text-[#005C40] dark:text-white font-inter">
                        {item.title}
                      </Text>
                      <Text className="text-xs text-gray-500 dark:text-gray-400 font-inter">
                        {item.description}
                      </Text>
                    </View>
                  </View>

                  <Pressable
                    onPress={() => handleAdd(item.id)}
                    className="bg-[#00995D] px-4 py-2 rounded-full active:scale-95 shadow-sm"
                  >
                    <Text className="text-xs font-bold text-white font-inter">+ Adicionar</Text>
                  </Pressable>
                </View>
              ))
            )}
          </ScrollView>

          <Pressable
            onPress={onClose}
            className="mt-4 bg-[#005C40] py-3 rounded-2xl items-center"
          >
            <Text className="text-sm font-bold text-white font-inter">Concluir</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
};
