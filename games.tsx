import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React from 'react';
import { Pressable, View } from 'react-native';

import { Page, T } from '@/components/ui';
import { useColors } from '@/theme';

export default function Games() {
  const c = useColors();
  const Row = ({ glyph, title, sub, to }: { glyph: string; title: string; sub: string; to?: string }) => (
    <Pressable
      disabled={!to}
      onPress={() => to && router.push(to as never)}
      style={{ flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: c.surf, borderColor: c.line, borderWidth: 1.5, borderRadius: 14, padding: 15, marginTop: 10, opacity: to ? 1 : 0.55 }}>
      <LinearGradient colors={[c.brand, c.gold]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ width: 52, height: 52, borderRadius: 14, alignItems: 'center', justifyContent: 'center' }}>
        <T style={{ fontFamily: 'Amiri_700Bold', fontSize: 30, color: '#fff' }}>{glyph}</T>
      </LinearGradient>
      <View style={{ flex: 1 }}>
        <T style={{ fontWeight: '700', fontSize: 16 }}>{title}</T>
        <T muted style={{ fontSize: 13 }}>{sub}</T>
      </View>
    </Pressable>
  );

  return (
    <Page>
      <T style={{ fontSize: 30, fontWeight: '800', letterSpacing: -0.5 }}>Games</T>
      <T muted>Learn by playing.</T>
      <Pressable onPress={() => router.push('/rocks' as never)} style={{ marginTop: 14 }}>
        <LinearGradient colors={['#14305E', '#E8956A', '#C23A0E']} locations={[0, 0.6, 1]} style={{ borderRadius: 24, padding: 18, minHeight: 156 }}>
          <T style={{ color: '#fff', opacity: 0.85, fontSize: 13 }}>Full screen</T>
          <T style={{ color: '#fff', fontSize: 22, fontWeight: '800' }}>Rocks to the garden</T>
          <T style={{ color: '#fff', opacity: 0.9 }}>Answer right to cross the canyon</T>
          <View style={{ alignSelf: 'flex-start', marginTop: 14, backgroundColor: '#fff', borderRadius: 999, paddingVertical: 9, paddingHorizontal: 18 }}>
            <T style={{ color: '#102A26', fontWeight: '700' }}>Play</T>
          </View>
        </LinearGradient>
      </Pressable>
      <Row glyph="ق" title="Verse journey" sub="Rebuild verses word by word" to="/journey" />
      <Row glyph="ب" title="Letter match" sub="Coming soon" />
      <Row glyph="ن" title="Stories quiz" sub="Coming soon" />
    </Page>
  );
}
