import { CalculationMethod, Coordinates, Madhab, PrayerTimes } from 'adhan';

export type Coords = { latitude: number; longitude: number; label: string };
export const KARACHI: Coords = { latitude: 24.8607, longitude: 67.0011, label: 'Karachi' };

export type Prayer = { name: 'Fajr' | 'Dhuhr' | 'Asr' | 'Maghrib' | 'Isha'; time: Date };

/** Daily times: University of Islamic Sciences, Karachi method, Hanafi Asr (common in Pakistan). */
export function timesFor(c: Coords, date: Date = new Date()): Prayer[] {
  const params = CalculationMethod.Karachi();
  params.madhab = Madhab.Hanafi;
  const t = new PrayerTimes(new Coordinates(c.latitude, c.longitude), date, params);
  return [
    { name: 'Fajr', time: t.fajr },
    { name: 'Dhuhr', time: t.dhuhr },
    { name: 'Asr', time: t.asr },
    { name: 'Maghrib', time: t.maghrib },
    { name: 'Isha', time: t.isha },
  ];
}

export type NextPrayer = { index: number; name: Prayer['name']; time: Date; msLeft: number; progress: number };

export function nextPrayer(c: Coords, now: Date = new Date()): NextPrayer {
  const today = timesFor(c, now);
  const idx = today.findIndex((p) => p.time.getTime() > now.getTime());
  const DAY = 86_400_000;
  if (idx >= 0) {
    const prev = idx > 0 ? today[idx - 1].time : timesFor(c, new Date(now.getTime() - DAY))[4].time;
    const total = today[idx].time.getTime() - prev.getTime();
    const left = today[idx].time.getTime() - now.getTime();
    return { index: idx, name: today[idx].name, time: today[idx].time, msLeft: left, progress: total > 0 ? 1 - left / total : 0 };
  }
  const tomorrow = timesFor(c, new Date(now.getTime() + DAY))[0];
  const total = tomorrow.time.getTime() - today[4].time.getTime();
  const left = tomorrow.time.getTime() - now.getTime();
  return { index: 0, name: 'Fajr', time: tomorrow.time, msLeft: left, progress: total > 0 ? 1 - left / total : 0 };
}

export function fmtTime(d: Date): string {
  return d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
}

export function fmtLeft(ms: number): string {
  const m = Math.max(0, Math.round(ms / 60_000));
  const h = Math.floor(m / 60);
  return h > 0 ? `${h}h ${m % 60}m` : `${m}m`;
}
