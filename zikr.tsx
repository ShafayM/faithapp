import { useFocusEffect } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useCallback, useRef } from 'react';
import { View } from 'react-native';

import { WebHandle, WebScreen } from '@/components/WebScreen';

export default function Zikr() {
  const ref = useRef<WebHandle>(null);
  // Pause the animation when the tab is not showing, to save battery.
  useFocusEffect(
    useCallback(() => {
      ref.current?.injectJavaScript('window.__resume&&window.__resume();true;');
      return () => ref.current?.injectJavaScript('window.__pause&&window.__pause();true;');
    }, []),
  );
  return (
    <View style={{ flex: 1, backgroundColor: '#0B1115' }}>
      <StatusBar style="light" />
      <WebScreen ref={ref} embed="zikr" bg="#0B1115" />
    </View>
  );
}
