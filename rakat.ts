export type RakatKind = 'sm' | 'sg' | 'f' | 'w' | 'n';
export type RakatStep = { count: number; label: string; kind: RakatKind };
export type RakatPrayer = { name: string; seq: RakatStep[] };

export const KIND_SUB: Record<RakatKind, string> = {
  sm: 'muakkadah', sg: 'ghair muakkadah', f: 'obligatory', w: 'wajib', n: 'optional',
};

const s = (count: number, label: string, kind: RakatKind): RakatStep => ({ count, label, kind });

// Hanafi school, as commonly taught in Pakistan. Farz counts are the same in every school; sunnah counts differ.
export const RAKAT: RakatPrayer[] = [
  { name: 'Fajr', seq: [s(2, 'Sunnah', 'sm'), s(2, 'Farz', 'f')] },
  { name: 'Dhuhr', seq: [s(4, 'Sunnah', 'sm'), s(4, 'Farz', 'f'), s(2, 'Sunnah', 'sm'), s(2, 'Nafl', 'n')] },
  { name: 'Asr', seq: [s(4, 'Sunnah', 'sg'), s(4, 'Farz', 'f')] },
  { name: 'Maghrib', seq: [s(3, 'Farz', 'f'), s(2, 'Sunnah', 'sm'), s(2, 'Nafl', 'n')] },
  { name: 'Isha', seq: [s(4, 'Sunnah', 'sg'), s(4, 'Farz', 'f'), s(2, 'Sunnah', 'sm'), s(2, 'Nafl', 'n'), s(3, 'Witr', 'w'), s(2, 'Nafl', 'n')] },
];

export const JUMUAH: RakatPrayer = {
  name: 'Jumuʿah (Fridays)',
  seq: [s(4, 'Sunnah', 'sm'), s(2, 'Farz', 'f'), s(4, 'Sunnah', 'sm'), s(2, 'Sunnah', 'sm'), s(2, 'Nafl', 'n')],
};
