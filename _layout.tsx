import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import React from 'react';
import type { ColorValue } from 'react-native';

import { useColors } from '@/theme';

type IconName = React.ComponentProps<typeof Ionicons>['name'];
const icon = (on: IconName, off: IconName) =>
  function TabIcon({ color, size, focused }: { color: ColorValue; size: number; focused: boolean }) {
    return <Ionicons name={focused ? on : off} size={size} color={color as string} />;
  };

export default function TabsLayout() {
  const c = useColors();
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: c.brand,
        tabBarInactiveTintColor: c.mute,
        tabBarStyle: { backgroundColor: c.surf, borderTopColor: c.line },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
      }}>
      <Tabs.Screen name="index" options={{ title: 'Home', tabBarIcon: icon('home', 'home-outline') }} />
      <Tabs.Screen name="quran" options={{ title: 'Quran', tabBarIcon: icon('book', 'book-outline') }} />
      <Tabs.Screen name="namaz" options={{ title: 'Namaz', tabBarIcon: icon('moon', 'moon-outline') }} />
      <Tabs.Screen name="zikr" options={{ title: 'Zikr', tabBarIcon: icon('radio-button-on', 'radio-button-off') }} />
      <Tabs.Screen name="games" options={{ title: 'Games', tabBarIcon: icon('game-controller', 'game-controller-outline') }} />
    </Tabs>
  );
}
