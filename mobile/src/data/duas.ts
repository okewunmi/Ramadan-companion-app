/**
 * Static duas bundled with the app so they work offline.
 * IMPORTANT: have a qualified scholar review all religious text before release.
 */

export type DuaCategory = 'ramadan' | 'morning' | 'evening' | 'sleep';

export interface Dua {
  id: string;
  category: DuaCategory;
  title: string;
  arabic: string;
  translation: string;
  source: string;
}

export const DUA_CATEGORIES: { key: DuaCategory; label: string }[] = [
  { key: 'ramadan', label: 'Ramadan' },
  { key: 'morning', label: 'Morning' },
  { key: 'evening', label: 'Evening' },
  { key: 'sleep', label: 'Sleep' },
];

export const DUAS: Dua[] = [
  {
    id: 'iftar',
    category: 'ramadan',
    title: 'Breaking the fast',
    arabic: 'ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ وَثَبَتَ الْأَجْرُ إِنْ شَاءَ اللَّهُ',
    translation: 'The thirst is gone, the veins are moistened, and the reward is confirmed, if Allah wills.',
    source: 'Abu Dawud',
  },
  {
    id: 'laylat-al-qadr',
    category: 'ramadan',
    title: 'Laylat al-Qadr',
    arabic: 'اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي',
    translation: 'O Allah, You are Forgiving and love forgiveness, so forgive me.',
    source: 'Tirmidhi',
  },
  {
    id: 'niyyah',
    category: 'ramadan',
    title: 'Intention to fast',
    arabic: 'وَبِصَوْمِ غَدٍ نَوَيْتُ مِنْ شَهْرِ رَمَضَانَ',
    translation: 'I intend to fast tomorrow in the month of Ramadan.',
    source: 'Customary wording',
  },
  {
    id: 'accept-from-us',
    category: 'ramadan',
    title: 'Accept our service',
    arabic: 'رَبَّنَا تَقَبَّلْ مِنَّا إِنَّكَ أَنتَ السَّمِيعُ الْعَلِيمُ',
    translation: 'Our Lord, accept this from us. Indeed, You are the All-Hearing, the All-Knowing.',
    source: 'Quran 2:127',
  },
  {
    id: 'morning',
    category: 'morning',
    title: 'Morning remembrance',
    arabic: 'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ',
    translation:
      'We have reached the morning and the dominion belongs to Allah. All praise is for Allah. None has the right to be worshipped but Allah alone, without partner.',
    source: 'Muslim',
  },
  {
    id: 'evening',
    category: 'evening',
    title: 'Evening remembrance',
    arabic: 'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ',
    translation:
      'We have reached the evening and the dominion belongs to Allah. All praise is for Allah. None has the right to be worshipped but Allah alone, without partner.',
    source: 'Muslim',
  },
  {
    id: 'sleep',
    category: 'sleep',
    title: 'Before sleeping',
    arabic: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا',
    translation: 'In Your name, O Allah, I die and I live.',
    source: 'Bukhari',
  },
];

/** A different dua each day, cycling through the list. */
export function duaOfTheDay(date: Date): Dua {
  const start = new Date(date.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((date.getTime() - start.getTime()) / 86_400_000);
  return DUAS[dayOfYear % DUAS.length]!;
}
