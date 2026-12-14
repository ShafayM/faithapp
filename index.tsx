import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Pressable, View } from 'react-native';

import { Ar, Card, Page, T } from '@/components/ui';
import { useCoords } from '@/lib/location';
import { fmtLeft, fmtTime, nextPrayer } from '@/lib/prayer';
import { verseFor } from '@/lib/reminders';
import { useColors } from '@/theme';

export default function Home() {
  const c = useColors();
  const { coords } = useCoords();
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(id);
  }, []);
  const next = nextPrayer(coords, now);
  const verse = verseFor(now);

  const Tile = ({ glyph, label, to }: { glyph: string; label: string; to: string }) => (
    <Pressable
      onPress={() => router.push(to as never)}
      style={{ flex: 1, flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: c.surf, borderColor: c.line, borderWidth: 1, borderRadius: 16, padding: 12 }}>
      <LinearGradient colors={[c.brand, c.gold]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ width: 44, height: 44, borderRadius: 14, alignItems: 'center', justifyContent: 'center' }}>
        <T style={{ fontFamily: 'Amiri_700Bold', fontSize: 24, color: '#fff' }}>{glyph}</T>
      </LinearGradient>
      <T style={{ fontWeight: '700', flexShrink: 1 }}>{label}</T>
    </Pressable>
  );

  return (
    <Page>
      <T muted>Assalamu alaikum</T>
      <T style={{ fontSize: 30, fontWeight: '800', letterSpacing: -0.5 }}>Today</T>

      <Pressable onPress={() => router.push('/namaz' as never)} style={{ marginTop: 16 }}>
        <LinearGradient colors={['#0A4339', '#0E6B5C', '#15826D']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ borderRadius: 24, padding: 20 }}>
          <T style={{ color: '#fff', opacity: 0.85 }}>Next prayer · {coords.label}</T>
          <T style={{ color: '#fff', fontSize: 32, fontWeight: '800', marginTop: 2 }}>
            {next.name} in {fmtLeft(next.msLeft)}
          </T>
          <T style={{ color: '#fff', opacity: 0.85 }}>{fmtTime(next.time)}</T>
          <View style={{ height: 6, borderRadius: 3, backgroundColor: 'rgba(255,255,255,0.22)', marginTop: 16, overflow: 'hidden' }}>
            <View style={{ height: 6, width: `${Math.round(Math.min(1, Math.max(0, next.progress)) * 100)}%`, backgroundColor: '#F3D58A' }} />
          </View>
        </LinearGradient>
      </Pressable>

      <Card style={{ marginTop: 14 }}>
        <T muted style={{ fontSize: 13 }}>Verse of the hour · {verse.ref}</T>
        <Ar>{verse.ar}</Ar>
        <T>{verse.en}</T>
        <Pressable onPress={() => router.push('/reminders' as never)} style={{ marginTop: 10 }}>
          <T style={{ color: c.brand, fontWeight: '700' }}>Set up hourly reminders</T>
        </Pressable>
      </Card>

      <View style={{ flexDirection: 'row', gap: 10, marginTop: 12 }}>
        <Tile glyph="ق" label="Quran" to="/quran" />
        <Tile glyph="ز" label="Zikr" to="/zikr" />
      </View>
      <View style={{ flexDirection: 'row', gap: 10, marginTop: 10 }}>
        <Tile glyph="ل" label="Games" to="/games" />
        <Tile glyph="آ" label="Reminders" to="/reminders" />
      </View>
    </Page>
  );
}
