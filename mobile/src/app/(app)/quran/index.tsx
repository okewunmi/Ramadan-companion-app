import { useEffect, useMemo, useState } from 'react';
import { FlatList, Pressable, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { ArabicText, Card, ErrorView, Icon, LoadingView, Screen, ScreenHeader, Text } from '@/components/ui';
import { useTheme } from '@/context/ThemeContext';
import { useSurahs } from '@/hooks/useQuran';
import { getJSON, StorageKeys } from '@/services/storage';
import { fonts } from '@/theme';

interface LastRead {
  surah: number;
  name: string;
  ayah: number;
}

export default function QuranScreen() {
  const { colors } = useTheme();
  const { data, isLoading, isError, refetch } = useSurahs();
  const [query, setQuery] = useState('');
  const [last, setLast] = useState<LastRead | null>(null);

  useEffect(() => {
    void getJSON<LastRead>(StorageKeys.quranLastRead).then(setLast);
  }, []);

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!data) return [];
    return q
      ? data.filter((s) => s.englishName.toLowerCase().includes(q) || s.englishNameTranslation.toLowerCase().includes(q) || String(s.number) === q)
      : data;
  }, [data, query]);

  return (
    <Screen padded={false}>
      <View style={{ paddingHorizontal: 24 }}>
        <ScreenHeader title="Al-Quran" />
        {last ? (
          <Card tone="deep" onPress={() => router.push(`/quran/${last.surah}`)} accessibilityLabel={`Continue reading ${last.name}`} style={{ marginBottom: 12 }}>
            <Text variant="caption" color="gold">Continue reading</Text>
            <Text variant="title" color="onDeep">{last.name}</Text>
            <Text variant="caption" color="onDeep">Ayah {last.ayah}</Text>
          </Card>
        ) : null}
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, height: 48, paddingHorizontal: 14, borderRadius: 16, backgroundColor: colors.surface, marginBottom: 12 }}>
          <Icon name="search" size={20} color={colors.textMuted} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search surah"
            placeholderTextColor={colors.textMuted}
            accessibilityLabel="Search surah"
            autoCorrect={false}
            style={{ flex: 1, color: colors.text, fontFamily: fonts.regular, fontSize: 15 }}
          />
        </View>
      </View>

      {isLoading ? <LoadingView message="Loading surahs" /> : null}
      {isError ? <ErrorView message="Could not load the surah list. Check your connection." onRetry={() => void refetch()} /> : null}
      {data ? (
        <FlatList
          data={list}
          keyExtractor={(s) => String(s.number)}
          contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 24, gap: 10 }}
          keyboardShouldPersistTaps="handled"
          renderItem={({ item: s }) => (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`${s.englishName}, ${s.numberOfAyahs} ayahs`}
              onPress={() => router.push(`/quran/${s.number}`)}
              style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: 20, backgroundColor: colors.surface }}
            >
              <View style={{ width: 40, height: 40, borderRadius: 14, backgroundColor: colors.tint, alignItems: 'center', justifyContent: 'center' }}>
                <Text variant="label" color="primaryText">{s.number}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text variant="bodyStrong">{s.englishName}</Text>
                <Text variant="caption" color="textMuted">
                  {s.englishNameTranslation} • {s.numberOfAyahs} ayahs • {s.revelationType}
                </Text>
              </View>
              <ArabicText size={22}>{s.name}</ArabicText>
            </Pressable>
          )}
        />
      ) : null}
    </Screen>
  );
}
