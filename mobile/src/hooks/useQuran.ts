import { useQuery } from '@tanstack/react-query';
import { quranApi } from '@/services/quranApi';

export const useSurahs = () =>
  useQuery({ queryKey: ['quran', 'surahs'], queryFn: quranApi.surahs, staleTime: Infinity });

export const useSurah = (n: number) =>
  useQuery({ queryKey: ['quran', 'surah', n], queryFn: () => quranApi.surah(n), staleTime: Infinity, enabled: n >= 1 && n <= 114 });
