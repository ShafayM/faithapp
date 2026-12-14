import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Location from 'expo-location';
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

import { Coords, KARACHI } from './prayer';

const KEY = 'faithapp.coords.v1';
type Result = 'ok' | 'denied' | 'error';
type Ctx = { coords: Coords; locate: () => Promise<Result> };

const LocationContext = createContext<Ctx>({ coords: KARACHI, locate: async () => 'error' });

export function LocationProvider({ children }: { children: React.ReactNode }) {
  const [coords, setCoords] = useState<Coords>(KARACHI);

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((raw) => {
        if (raw) setCoords(JSON.parse(raw) as Coords);
      })
      .catch(() => {});
  }, []);

  const locate = useCallback(async (): Promise<Result> => {
    try {
      const perm = await Location.requestForegroundPermissionsAsync();
      if (perm.status !== 'granted') return 'denied';
      const pos = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
      let label = 'Your location';
      try {
        const [place] = await Location.reverseGeocodeAsync(pos.coords);
        label = place?.city || place?.subregion || place?.region || label;
      } catch {}
      const next: Coords = { latitude: pos.coords.latitude, longitude: pos.coords.longitude, label };
      setCoords(next);
      await AsyncStorage.setItem(KEY, JSON.stringify(next));
      return 'ok';
    } catch {
      return 'error';
    }
  }, []);

  const value = useMemo(() => ({ coords, locate }), [coords, locate]);
  return <LocationContext.Provider value={value}>{children}</LocationContext.Provider>;
}

export const useCoords = () => useContext(LocationContext);
