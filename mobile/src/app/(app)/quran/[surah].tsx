import { useCallback, useRef, useState } from 'react';
import { FlatList, type FlatListProps } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { AyahItem } from '@/components/quran/AyahItem';
import { OptionPicker } from '@/components/settings/OptionPicker';
import { ArabicText, ErrorView, IconButton, LoadingView, Screen, ScreenHeader, Text } from '@/components/ui';
import { useSettings } from '@/context/SettingsContext';
import { RECITERS } from '@/data/reciters';
import { useSurah } from '@/hooks/useQuran';
import { useSurahAudio } from '@/hooks/useSurahAudio';
import { setJSON, StorageKeys } from '@/services/storage';
import type { Ayah } from '@/services/quranApi';
type ViewableInfo = Parameters<NonNullable<FlatListProps<Ayah>['onViewableItemsChanged']>>[0];

export default function SurahReaderScreen() {
  const { surah } = useLocalSearchParams<{ surah: string }>();
  const n = Number(surah);
  const { data, isLoading, isError, refetch } = useSurah(n);
  const { settings, update } = useSettings();
  const { playing, loading: audioLoading, error: audioError, toggle } = useSurahAudio(n, settings.reciter);
  const [showTranslation, setShowTranslation] = useState(true);

  const meta = data?.meta;
  const metaRef = useRef(meta);
  metaRef.current = meta;

  // Remember the first visible ayah so Home can offer "Continue reading".
  const onViewable = useRef(({ viewableItems }: ViewableInfo) => {
    const first = viewableItems[0]?.item as Ayah | undefined;
    if (first && metaRef.current) {
      void setJSON(StorageKeys.quranLastRead, { surah: metaRef.current.number, name: metaRef.current.englishName, ayah: first.numberInSurah });
    }
  }).current;

  const renderItem = useCallback(
    ({ item }: { item: Ayah }) => <AyahItem ayah={item} showTranslation={showTranslation} />,
    [showTranslation],
  );

  return (
    <Screen padded={false}>
      <ScreenHeader
        title={meta?.englishName ?? 'Quran'}
        right={
          <IconButton
            icon={playing ? 'pause' : 'play'}
            label={playing ? 'Pause recitation' : 'Play recitation'}
            tone="primary"
            onPress={toggle}
          />
        }
      />
      {isLoading ? <LoadingView message="Loading surah" /> : null}
      {isError ? <ErrorView message="Could not load this surah. Check your connection." onRetry={() => void refetch()} /> : null}
      {data ? (
        <FlatList
          data={data.ayahs}
          extraData={showTranslation}
          keyExtractor={(a) => String(a.number)}
          renderItem={renderItem}
          onViewableItemsChanged={onViewable}
          viewabilityConfig={{ itemVisiblePercentThreshold: 60 }}
          contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 32 }}
          ListHeaderComponent={
            <>
              <ArabicText size={34} align="center" color="primaryText">
                {data.meta.name}
              </ArabicText>
              <Text variant="caption" color="textMuted" align="center" style={{ marginBottom: 8 }}>
                {data.meta.englishNameTranslation} • {data.meta.numberOfAyahs} ayahs {audioLoading ? '• loading audio' : ''}
                {audioError ? '• audio unavailable, tap play to retry' : ''}
              </Text>
              <OptionPicker title="Reciter" options={RECITERS} value={settings.reciter} onChange={(reciter) => update({ reciter })} />
              <Text
                variant="bodyStrong"
                color="primaryText"
                align="center"
                accessibilityRole="button"
                onPress={() => setShowTranslation((v) => !v)}
                style={{ paddingVertical: 8 }}
              >
                {showTranslation ? 'Hide translation' : 'Show translation'}
              </Text>
            </>
          }
        />
      ) : null}
    </Screen>
  );
}
