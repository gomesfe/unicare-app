import React, { memo } from 'react';
import { View, Text, Pressable } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { safeHaptics } from '@/src/utils/haptics';
import { useTranslation } from 'react-i18next';

import { AppIcon, IconName } from '../ui/AppIcon';

export interface TabItem {
  name: string;
  icon: IconName;
  activeIcon: IconName;
  label: string;
}

export interface FloatingBottomBarProps {
  tabs: TabItem[];
  activeTab: string;
  onTabPress: (tabName: string) => void;
  onCenterPress: () => void;
}

const TabButton = memo(({
  tab,
  isActive,
  onPress,
}: {
  tab: TabItem;
  isActive: boolean;
  onPress: () => void;
}) => {
  const { t } = useTranslation();
  const scale = useSharedValue(isActive ? 1.15 : 1);

  React.useEffect(() => {
    scale.value = withSpring(isActive ? 1.15 : 1, { damping: 12 });
  }, [isActive, scale]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const iconName = (isActive ? tab.activeIcon : tab.icon) as IconName;
  const activeColor = '#00995D';
  const inactiveColor = '#94A3B8';

  return (
    <Pressable
      onPress={() => {
        safeHaptics.selection();
        onPress();
      }}
      className="items-center px-3 py-1 active:opacity-75"
    >
      <Animated.View style={animatedStyle} className="items-center">
        <AppIcon name={iconName} size={22} color={isActive ? activeColor : inactiveColor} />
        <Text 
          className={`text-[10px] mt-1 font-inter ${
            isActive 
              ? 'text-[#00995D] dark:text-[#B1D34B] font-bold' 
              : 'text-slate-500 dark:text-slate-400 font-medium'
          }`}
        >
          {t(tab.label)}
        </Text>
        {isActive && (
          <View className="absolute -bottom-3 w-1.5 h-1.5 rounded-full bg-[#00995D] dark:bg-[#B1D34B]" />
        )}
      </Animated.View>
    </Pressable>
  );
});

TabButton.displayName = 'TabButton';

const CenterButton = memo(({ onPress }: { onPress: () => void }) => {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.9, { damping: 10 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 10 });
  };

  return (
    <View className="-mt-8 mx-2">
      <Pressable
        onPress={() => {
          safeHaptics.impact(Haptics.ImpactFeedbackStyle.Medium);
          onPress();
        }}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        className="active:opacity-85"
      >
        <Animated.View 
          style={[{ elevation: 8 }, animatedStyle]} 
          className="w-14 h-14 rounded-full bg-[#00995D] items-center justify-center shadow-lg shadow-[#00995D]/30 border-2 border-white dark:border-[#151D2A]"
        >
          <AppIcon name="add" size={28} color="#FFFFFF" />
        </Animated.View>
      </Pressable>
    </View>
  );
});

CenterButton.displayName = 'CenterButton';

export const FloatingBottomBarComponent: React.FC<FloatingBottomBarProps> = ({
  tabs,
  activeTab,
  onTabPress,
  onCenterPress,
}) => {
  if (tabs.length < 4) return null;

  return (
    <View className="absolute bottom-6 left-5 right-5">
      <View 
        className="flex-row items-center justify-between bg-white dark:bg-[#151D2A] rounded-full px-5 py-3 shadow-xl shadow-black/10 dark:shadow-black/40 border border-slate-200 dark:border-[#263345]"
        style={{ elevation: 12 }}
      >
        <View className="flex-row gap-4">
          <TabButton 
            tab={tabs[0]} 
            isActive={activeTab === tabs[0].name} 
            onPress={() => onTabPress(tabs[0].name)} 
          />
          <TabButton 
            tab={tabs[1]} 
            isActive={activeTab === tabs[1].name} 
            onPress={() => onTabPress(tabs[1].name)} 
          />
        </View>

        <CenterButton onPress={onCenterPress} />

        <View className="flex-row gap-4">
          <TabButton 
            tab={tabs[2]} 
            isActive={activeTab === tabs[2].name} 
            onPress={() => onTabPress(tabs[2].name)} 
          />
          <TabButton 
            tab={tabs[3]} 
            isActive={activeTab === tabs[3].name} 
            onPress={() => onTabPress(tabs[3].name)} 
          />
        </View>
      </View>
    </View>
  );
};

export const FloatingBottomBar = memo(FloatingBottomBarComponent);
export default FloatingBottomBar;
