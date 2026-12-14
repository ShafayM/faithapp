import React, { useState } from 'react';
import { Modal, Pressable, Text, View } from 'react-native';

import { Card, Page, T } from '@/components/ui';
import { FATIHA, Word } from '@/lib/fatiha';
import { useColors } from '@/theme';

const SURAHS = [
  { n: 'Al-Fatihah', m: 'The Opening', v: 7, ar: 'الفاتحة', ready: true },
  { n: 'Al-Baqarah', m: 'The Cow', v: 286, ar: 'البقرة', ready: false },
  { n: 'Ali ʿImran', m: 'The Family of Imran', v: 200, ar: 'آل عمران', ready: false },
  { n: 'Yasin', m: 'Ya Sin', v: 83, ar: 'يس', ready: false },
];

export default function Quran() {
  const c = useColors();
  const [open, setOpen] = useState(false);
  const [word, setWord] = useState<Word | null>(null);

  if (!open) {
    return (
      <Page>
        <T style={{ fontSize: 30, fontWeight: '800', letterSpacing: -0.5 }}>Quran</T>
        {SURAHS.map((s) => (
          <Pressable
            key={s.n}
            disabled={!s.ready}
            onPress={() => setOpen(true)}
            style={{ marginTop: 10, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: c.surf, borderColor: c.line, borderWidth: 1.5, borderRadius: 14, padding: 15, opacity: s.ready ? 1 : 0.55 }}>
            <View>
              <T style={{ fontWeight: '700', fontSize: 16 }}>{s.n}</T>
              <T muted style={{ fontSize: 13 }}>{s.m} · {s.v} verses{s.ready ? '' : ' · coming soon'}</T>
            </View>
            <Text style={{ fontFamily: 'Amiri_400Regular', fontSize: 24, color: c.ink }}>{s.ar}</Text>
          </Pressable>
        ))}
      </Page>
    );
  }

  return (
    <Page>
      <Pressable onPress={() => setOpen(false)} style={{ alignSelf: 'flex-start', paddingVertical: 6 }}>
        <T style={{ color: c.brand, fontWeight: '700' }}>‹ Back</T>
      </Pressable>
      <T style={{ fontSize: 26, fontWeight: '800' }}>Al-Fatihah</T>
      <T muted>The Opening · 7 verses</T>
      <Card style={{ marginTop: 12 }}>
        <T muted style={{ fontSize: 13 }}>Tap any word to see how it is pronounced.</T>
        <T muted style={{ fontSize: 13, marginTop: 4 }}>Recitation practice with red highlights is planned for a later version.</T>
      </Card>
      {FATIHA.map((v, k) => (
        <View key={k} style={{ paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: c.line }}>
          <Text style={{ textAlign: 'right', writingDirection: 'rtl', fontFamily: 'Amiri_400Regular', fontSize: 30, lineHeight: 56, color: c.ink }}>
            {v.words.map((w, j) => (
              <Text key={j} onPress={() => setWord(w)}>
                {w.a}{' '}
              </Text>
            ))}
          </Text>
          <T muted style={{ fontSize: 13 }}>{k + 1}. {v.en}</T>
        </View>
      ))}

      <Modal visible={!!word} transparent animationType="slide" onRequestClose={() => setWord(null)}>
        <Pressable onPress={() => setWord(null)} style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' }}>
          <Pressable style={{ backgroundColor: c.surf, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 20, paddingBottom: 36, alignItems: 'center' }}>
            <T muted style={{ fontWeight: '700', fontSize: 13 }}>Pronunciation</T>
            <Text style={{ fontFamily: 'Amiri_400Regular', fontSize: 52, lineHeight: 84, color: c.brand, writingDirection: 'rtl' }}>{word?.a}</Text>
            <T style={{ fontSize: 24, fontWeight: '800' }}>{word?.t}</T>
            <T muted style={{ textAlign: 'center', marginTop: 8, lineHeight: 21 }}>{word?.tip}</T>
            <Pressable onPress={() => setWord(null)} style={{ marginTop: 16, backgroundColor: c.brand, borderRadius: 16, paddingVertical: 14, paddingHorizontal: 40 }}>
              <T style={{ color: c.onBrand, fontWeight: '700', fontSize: 16 }}>Got it</T>
            </Pressable>
          </Pressable>
        </Pressable>
      </Modal>
    </Page>
  );
}
