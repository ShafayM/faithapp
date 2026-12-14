export type Word = { a: string; t: string; tip: string };
export type FatihaVerse = { en: string; words: Word[] };

const AR: [string, string][] = [
  ['بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ', 'In the name of Allah, the Most Gracious, the Most Merciful.'],
  ['ٱلْحَمْدُ لِلَّهِ رَبِّ ٱلْعَـٰلَمِينَ', 'All praise is for Allah, Lord of all worlds.'],
  ['ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ', 'The Most Gracious, the Most Merciful.'],
  ['مَـٰلِكِ يَوْمِ ٱلدِّينِ', 'Master of the Day of Judgment.'],
  ['إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ', 'You alone we worship, and You alone we ask for help.'],
  ['ٱهْدِنَا ٱلصِّرَٰطَ ٱلْمُسْتَقِيمَ', 'Guide us to the straight path.'],
  ['صِرَٰطَ ٱلَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ ٱلْمَغْضُوبِ عَلَيْهِمْ وَلَا ٱلضَّآلِّينَ', 'The path of those You have blessed, not of those who earned anger, nor of those who went astray.'],
];

const TR: string[][] = [
  ['bismi', 'Allāhi', 'ar-raḥmāni', 'ar-raḥīm'],
  ['al-ḥamdu', 'lillāhi', 'rabbi', 'al-ʿālamīn'],
  ['ar-raḥmāni', 'ar-raḥīm'],
  ['māliki', 'yawmi', 'ad-dīn'],
  ['iyyāka', 'naʿbudu', 'wa-iyyāka', 'nastaʿīn'],
  ['ihdinā', 'aṣ-ṣirāṭa', 'al-mustaqīm'],
  ['ṣirāṭa', 'alladhīna', 'anʿamta', 'ʿalayhim', 'ghayri', 'al-maghḍūbi', 'ʿalayhim', 'wa-lā', 'aḍ-ḍāllīn'],
];

export function tipFor(t: string): string {
  if (t === 'aḍ-ḍāllīn') return 'Stretch the long ā for six counts, press the heavy ḍ, and hold the doubled l.';
  const o: string[] = [];
  if (/ʿ/.test(t)) o.push('ʿ (ʿayn) comes from deep in the throat. It isn’t a plain “a”.');
  if (/ḥ/.test(t)) o.push('ḥ is a soft, breathy “h” from the middle of the throat.');
  if (/[ṣṭ]/.test(t)) o.push('ṣ and ṭ are heavy: raise the back of the tongue so the sound is full.');
  if (/ḍ/.test(t)) o.push('ḍ is a heavy “d” made with the side of the tongue.');
  if (/gh/.test(t)) o.push('gh is a gargled sound at the back of the throat.');
  if (/yy/.test(t)) o.push('Hold the doubled y (shaddah) for a beat.');
  return o.length ? o.slice(0, 2).join(' ') : 'Say it slowly, syllable by syllable, then repeat at normal speed.';
}

export const FATIHA: FatihaVerse[] = AR.map(([ar, en], k) => ({
  en,
  words: ar.split(' ').map((a, j) => ({ a, t: TR[k][j], tip: tipFor(TR[k][j]) })),
}));
