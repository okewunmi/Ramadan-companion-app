import { useCallback, useEffect } from 'react';
import { useAudioPlayer, useAudioPlayerStatus } from 'expo-audio';
import { surahAudioUrl } from '@/services/quranApi';

/** Streams the recitation of one surah. Playback stops when the screen closes. */
export function useSurahAudio(surah: number) {
  const player = useAudioPlayer(surahAudioUrl(surah));
  const status = useAudioPlayerStatus(player);

  useEffect(() => {
    return () => {
      try {
        player.pause();
      } catch {
        // the player may already be released
      }
    };
  }, [player]);

  const toggle = useCallback(() => {
    if (status.playing) player.pause();
    else player.play();
  }, [player, status.playing]);

  return { playing: status.playing, loading: !status.isLoaded, toggle };
}
