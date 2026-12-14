import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Notifications from 'expo-notifications';
import { useCallback, useEffect, useState } from 'react';
import { Platform } from 'react-native';

import { Verse, VERSES } from './verses';

export type ReminderSettings = {
  enabled: boolean;
  everyHours: 1 | 2 | 3;
  startHour: number; // 0-23, first reminder of the day
  endHour: number; // 0-23, last reminder of the day
};

export const DEFAULT_SETTINGS: ReminderSettings = { enabled: false, everyHours: 1, startHour: 6, endHour: 22 };

const KEY = 'faithapp.reminders.v1';
const CHANNEL_ID = 'verses';
const MAX_SCHEDULED = 60; // iOS keeps at most 64 pending local notifications, so we schedule a rolling window

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

export async function loadSettings(): Promise<ReminderSettings> {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    return raw ? { ...DEFAULT_SETTINGS, ...(JSON.parse(raw) as Partial<ReminderSettings>) } : DEFAULT_SETTINGS;
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export async function saveSettings(s: ReminderSettings): Promise<void> {
  await AsyncStorage.setItem(KEY, JSON.stringify(s));
}

/** The verse for a given hour: the same hour always gives the same verse, and each hour a different one. */
export function verseFor(date: Date): Verse {
  return VERSES[Math.floor(date.getTime() / 3_600_000) % VERSES.length];
}

export function upcomingSlots(s: ReminderSettings, max: number): Date[] {
  const out: Date[] = [];
  const first = new Date();
  first.setMinutes(0, 0, 0);
  first.setHours(first.getHours() + 1);
  for (let i = 0; i < 24 * 14 && out.length < max; i++) {
    const t = new Date(first.getTime() + i * 3_600_000);
    const h = t.getHours();
    if (h < s.startHour || h > s.endHour) continue;
    if ((h - s.startHour) % s.everyHours !== 0) continue;
    out.push(t);
  }
  return out;
}

export async function ensurePermission(): Promise<boolean> {
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync(CHANNEL_ID, {
      name: 'Verse of the hour',
      importance: Notifications.AndroidImportance.DEFAULT,
      vibrationPattern: [0, 150],
    });
  }
  const current = await Notifications.getPermissionsAsync();
  if (current.granted) return true;
  const asked = await Notifications.requestPermissionsAsync();
  return asked.granted;
}

async function cancelVerseReminders(): Promise<void> {
  const all = await Notifications.getAllScheduledNotificationsAsync();
  await Promise.all(
    all
      .filter((n) => (n.content.data as { kind?: string } | undefined)?.kind === 'verse')
      .map((n) => Notifications.cancelScheduledNotificationAsync(n.identifier)),
  );
}

/**
 * Clears the old verse reminders and schedules the next ones.
 * Called on app start, when the app returns to the foreground, and whenever settings change,
 * so the rolling window keeps moving forward as the app is used.
 * Returns false if notifications are switched on but permission was refused.
 */
export async function refreshVerseReminders(settings: ReminderSettings): Promise<boolean> {
  await cancelVerseReminders();
  if (!settings.enabled) return true;
  if (!(await ensurePermission())) return false;
  for (const when of upcomingSlots(settings, MAX_SCHEDULED)) {
    const v = verseFor(when);
    await Notifications.scheduleNotificationAsync({
      identifier: `verse-${when.getTime()}`,
      content: { title: v.ref, body: `${v.ar}\n${v.en}`, data: { kind: 'verse', ref: v.ref }, sound: false },
      trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date: when, channelId: CHANNEL_ID },
    });
  }
  return true;
}

export function useReminderSettings() {
  const [settings, setSettings] = useState<ReminderSettings>(DEFAULT_SETTINGS);
  const [ready, setReady] = useState(false);
  const [denied, setDenied] = useState(false);

  useEffect(() => {
    loadSettings().then((s) => {
      setSettings(s);
      setReady(true);
    });
  }, []);

  const update = useCallback(async (patch: Partial<ReminderSettings>) => {
    const next = { ...settings, ...patch };
    if (next.endHour < next.startHour) {
      if ('startHour' in patch) next.endHour = next.startHour;
      else next.startHour = next.endHour;
    }
    setSettings(next);
    await saveSettings(next);
    const ok = await refreshVerseReminders(next);
    setDenied(!ok);
  }, [settings]);

  return { settings, update, ready, denied };
}
