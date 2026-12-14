import React, { useEffect, useState } from 'react';
import { Alert, Pressable, View } from 'react-native';

import { Card, Page, T } from '@/components/ui';
import { useCoords } from '@/lib/location';
import { fmtLeft, fmtTime, nextPrayer, timesFor } from '@/lib/prayer';
import { JUMUAH, KIND_SUB, RAKAT, RakatPrayer } from '@/lib/rakat';
import { useColors } from '@/theme';

function RakatRow({ p, when, open, onToggle, highlight }: { p: RakatPrayer; when: string; open: boolean; onToggle: () => void; highlight: boolean }) {
  const c = useColors();
  const total = p.seq.reduce((a, s) => a + s.count, 0);
  const farz = p.seq.filter((s) => s.kind === 'f').reduce((a, s) => a + s.count, 0);
  return (
    <View style={{ backgroundColor: c.surf, borderColor: highlight ? c.gold : c.line, borderWidth: 1, borderRadius: 16, marginTop: 10, overflow: 'hidden' }}>
      <Pressable onPress={onToggle} accessibilityRole="button" accessibilityState={{ expanded: open }} style={{ padding: 14, paddingBottom: 6, flexDirection: 'row', alignItems: 'center' }}>
        <T style={{ fontSize: 17, fontWeight: '800', flex: 1 }}>{p.name}</T>
        <T muted>{when}  {open ? '⌃' : '⌄'}</T>
      </Pressable>
      <T muted style={{ paddingHorizontal: 14, paddingBottom: 12, fontSize: 13, lineHeight: 19 }}>
        {p.seq.map((s) => `${s.count} ${s.label}`).join(' · ')} — {total} rakat, {farz} farz
      </T>
      {open && (
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, padding: 14, paddingTop: 0 }}>
          {p.seq.map((s, i) => {
            const farzStyle = s.kind === 'f';
            return (
              <View
                key={i}
                style={{
                  minWidth: 84, flexGrow: 1, borderRadius: 14, padding: 10, alignItems: 'center', borderWidth: 1.5,
                  borderStyle: s.kind === 'n' ? 'dashed' : 'solid',
                  borderColor: farzStyle ? c.brand : s.kind === 'w' ? c.gold : s.kind === 'sm' ? c.brand : c.line,
                  backgroundColor: farzStyle ? c.brand : s.kind === 'w' ? c.goldBg : 'transparent',
                }}>
                <T style={{ fontSize: 26, fontWeight: '800', color: farzStyle ? c.onBrand : c.ink }}>{s.count}</T>
                <T style={{ fontWeight: '700', fontSize: 13, color: farzStyle ? c.onBrand : c.ink }}>{s.label}</T>
                <T style={{ fontSize: 11, color: farzStyle ? c.onBrand : c.mute }}>{KIND_SUB[s.kind]}</T>
              </View>
            );
          })}
        </View>
      )}
    </View>
  );
}

export default function Namaz() {
  const c = useColors();
  const { coords, locate } = useCoords();
  const [now, setNow] = useState(new Date());
  const [openMap, setOpenMap] = useState<Record<number, boolean>>({});
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(id);
  }, []);
  const times = timesFor(coords, now);
  const next = nextPrayer(coords, now);
  const isOpen = (i: number) => openMap[i] ?? i === next.index;

  const useMyLocation = async () => {
    const r = await locate();
    if (r === 'denied') Alert.alert('Location is off', 'Allow location in Settings to get accurate prayer times, or keep using Karachi.');
    else if (r === 'error') Alert.alert('Couldn’t find your location', 'Please try again in a moment.');
  };

  return (
    <Page>
      <T style={{ fontSize: 30, fontWeight: '800', letterSpacing: -0.5 }}>Namaz time</T>
      <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 6, gap: 10 }}>
        <T muted style={{ flex: 1 }}>{coords.label} · Karachi method, Hanafi Asr</T>
        <Pressable onPress={useMyLocation} style={{ borderColor: c.line, borderWidth: 1.5, borderRadius: 12, paddingVertical: 8, paddingHorizontal: 12 }}>
          <T style={{ fontWeight: '700', fontSize: 13 }}>Use my location</T>
        </Pressable>
      </View>

      {RAKAT.map((p, i) => (
        <RakatRow
          key={p.name}
          p={p}
          when={`${fmtTime(times[i].time)}${i === next.index ? ` · in ${fmtLeft(next.msLeft)}` : ''}`}
          open={isOpen(i)}
          highlight={i === next.index}
          onToggle={() => setOpenMap((m) => ({ ...m, [i]: !isOpen(i) }))}
        />
      ))}
      <RakatRow p={JUMUAH} when="Fridays" open={isOpen(5)} highlight={false} onToggle={() => setOpenMap((m) => ({ ...m, 5: !isOpen(5) }))} />

      <Card style={{ marginTop: 14 }}>
        <T muted style={{ fontSize: 13, lineHeight: 20 }}>
          <T style={{ fontWeight: '700', fontSize: 13 }}>Farz</T> is obligatory. <T style={{ fontWeight: '700', fontSize: 13 }}>Wajib</T> (Witr) is necessary, one step below farz in the Hanafi school. <T style={{ fontWeight: '700', fontSize: 13 }}>Sunnah muakkadah</T> is strongly emphasised, <T style={{ fontWeight: '700', fontSize: 13 }}>ghair muakkadah</T> is not emphasised, and <T style={{ fontWeight: '700', fontSize: 13 }}>Nafl</T> is optional. The order shown is the order you pray them. Counts follow the Hanafi school as commonly taught in Pakistan. Farz counts are the same in every school, while sunnah counts differ.
        </T>
      </Card>
    </Page>
  );
}
