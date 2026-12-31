import { useCallback, useEffect, useRef, useState } from 'react';
import { useAudioPlayer, useAudioPlayerStatus } from 'expo-audio';
import { useQuery } from '@tanstack/react-query';
import type { ReciterId } from '@/data/reciters';
import { quranApi } from '@/services/quranApi';

/** Plays one surah ayah by ayah with the chosen reciter. Playback stops when the screen closes. */
export function useSurahAudio(surah: number, reciter: ReciterId) {
  const { data: urls, isError, refetch } = useQuery({
    queryKey: ['quran', 'audio', surah, reciter],
    queryFn: () => quranApi.ayahAudio(surah, reciter),
    staleTime: Infinity,
    enabled: surah >= 1 && surah <= 114,
  });

  const player = useAudioPlayer(null);
  const status = useAudioPlayerStatus(player);
  const [playing, setPlaying] = useState(false);
  const index = useRef(0);

  const load = useCallback(
    (i: number) => {
      const url = urls?.[i];
      if (!url) return;
      index.current = i;
      player.replace(url);
    },
    [player, urls],
  );

  // A new surah or reciter starts again from the first ayah, paused.
  useEffect(() => {
    player.pause();
    setPlaying(false);
    index.current = 0;
    load(0);
  }, [player, load, surah, reciter]);

  // Move to the next ayah when the current one ends.
  useEffect(() => {
    const sub = player.addListener('playbackStatusUpdate', (s) => {
      if (!s.didJustFinish || !urls) return;
      const next = index.current + 1;
      if (next < urls.length) {
        load(next);
        player.play();
      } else {
        setPlaying(false);
        load(0);
      }
    });
    return () => sub.remove();
  }, [player, urls, load]);

  const toggle = useCallback(() => {
    if (isError) {
      void refetch();
    } else if (playing) {
      player.pause();
      setPlaying(false);
    } else if (urls) {
      player.play();
      setPlaying(true);
    }
  }, [player, playing, urls, isError, refetch]);

  return { playing, loading: !isError && (!urls || !status.isLoaded), error: isError, toggle };
}
