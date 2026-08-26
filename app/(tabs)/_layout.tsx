import React from 'react';
import { Tabs, useRouter } from 'expo-router';
import { FloatingBottomBar } from '@/src/components/navigation/FloatingBottomBar';
import { useTranslation } from 'react-i18next';

export default function TabLayout() {
  const { t } = useTranslation();
  const router = useRouter();

  return (
    <Tabs
      screenOptions={{ headerShown: false }}
      tabBar={(props) => {
        const activeRoute = props.state.routes[props.state.index]?.name || 'home';
        
        const tabs: any[] = [
          { name: 'home', icon: 'home', activeIcon: 'home', label: t('tabs.home', { defaultValue: 'Início' }) },
          { name: 'score', icon: 'score', activeIcon: 'score', label: t('tabs.score', { defaultValue: 'Score' }) },
          { name: 'challenges', icon: 'challenges', activeIcon: 'challenges', label: t('tabs.challenges', { defaultValue: 'Desafios' }) },
          { name: 'profile', icon: 'profile', activeIcon: 'profile', label: t('tabs.profile', { defaultValue: 'Perfil' }) },
        ];

        return (
          <FloatingBottomBar
            tabs={tabs}
            activeTab={activeRoute}
            onTabPress={(tabName) => {
              const route = props.state.routes.find(r => r.name === tabName);
              if (route) {
                const event = props.navigation.emit({
                  type: 'tabPress',
                  target: route.key,
                  canPreventDefault: true,
                });
                if (!event.defaultPrevented) {
                  props.navigation.navigate(tabName);
                }
              }
            }}
            onCenterPress={() => {
              router.push('/checkin');
            }}
          />
        );
      }}
    >
      <Tabs.Screen name="home" options={{ title: t('tabs.home', { defaultValue: 'Início' }) }} />
      <Tabs.Screen name="score" options={{ title: t('tabs.score', { defaultValue: 'Score' }) }} />
      <Tabs.Screen name="challenges" options={{ title: t('tabs.challenges', { defaultValue: 'Desafios' }) }} />
      <Tabs.Screen name="profile" options={{ title: t('tabs.profile', { defaultValue: 'Perfil' }) }} />
    </Tabs>
  );
}
