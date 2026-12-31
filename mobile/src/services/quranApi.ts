import { getJSON, setJSON } from './storage';

const BASE = 'https://api.alquran.cloud/v1';

export interface SurahMeta {
  number: number;
  name: string;
  englishName: string;
  englishNameTranslation: string;
  numberOfAyahs: number;
  revelationType: string;
}

export interface Ayah {
  number: number;
  numberInSurah: number;
  arabic: string;
  translation: string;
  page: number;
}

export interface SurahContent {
  meta: SurahMeta;
  ayahs: Ayah[];
}

async function cached<T>(key: string, load: () => Promise<T>): Promise<T> {
  const hit = await getJSON<T>(key);
  if (hit) return hit;
  const fresh = await load();
  await setJSON(key, fresh);
  return fresh;
}

async function get<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE}${path}`);
  if (!res.ok) throw new Error(`Quran API ${res.status}`);
  const body = (await res.json()) as { data: T };
  return body.data;
}

/** The Quran text never changes, so it is cached forever on the device after the first load. */
export const quranApi = {
  surahs: () => cached('quran.surahs.v1', () => get<SurahMeta[]>('/surah')),

  /** One audio URL per ayah, in order. The API picks a bitrate that exists for the reciter. */
  ayahAudio: (n: number, reciter: string) =>
    cached(`quran.audio.${reciter}.${n}.v1`, async () => {
      const { ayahs } = await get<{ ayahs: { audio: string }[] }>(`/surah/${n}/${reciter}`);
      return ayahs.map((a) => a.audio);
    }),

  surah: (n: number) =>
    cached<SurahContent>(`quran.surah.${n}.v1`, async () => {
      type Edition = SurahMeta & { ayahs: { number: number; numberInSurah: number; text: string; page: number }[] };
      const [ar, en] = await get<Edition[]>(`/surah/${n}/editions/quran-uthmani,en.sahih`);
      const { ayahs: arAyahs, ...meta } = ar!;
      return {
        meta,
        ayahs: arAyahs.map((a, i) => ({
          number: a.number,
          numberInSurah: a.numberInSurah,
          arabic: a.text,
          translation: en!.ayahs[i]?.text ?? '',
          page: a.page,
        })),
      };
    }),
};
