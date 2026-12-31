import { useMemo, useState } from 'react';
import { FlatList, TextInput, View } from 'react-native';
import { ArabicText, Card, Icon, Screen, ScreenHeader, Text } from '@/components/ui';
import { useTheme } from '@/context/ThemeContext';
import { NAMES } from '@/data/names';
import { fonts } from '@/theme';

export default function NamesScreen() {
  const { colors } = useTheme();
  const [query, setQuery] = useState('');

  const data = useMemo(() => {
    const q = query.trim().toLowerCase();
    const all = NAMES.map((n, i) => ({ n, index: i + 1 }));
    return q ? all.filter(({ n }) => n[1].toLowerCase().includes(q) || n[2].toLowerCase().includes(q)) : all;
  }, [query]);

  return (
    <Screen padded={false}>
      <View style={{ paddingHorizontal: 24 }}>
        <ScreenHeader title="99 Names" />
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: 8,
            height: 48,
            paddingHorizontal: 14,
            borderRadius: 16,
            backgroundColor: colors.surface,
            marginBottom: 12,
          }}
        >
          <Icon name="search" size={20} color={colors.textMuted} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search by name or meaning"
            placeholderTextColor={colors.textMuted}
            accessibilityLabel="Search names"
            autoCorrect={false}
            style={{ flex: 1, color: colors.text, fontFamily: fonts.regular, fontSize: 15 }}
          />
        </View>
      </View>
      <FlatList
        data={data}
        keyExtractor={(item) => String(item.index)}
        contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 24, gap: 10 }}
        keyboardShouldPersistTaps="handled"
        renderItem={({ item }) => (
          <Card>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <View style={{ width: 36, height: 36, borderRadius: 12, backgroundColor: colors.tint, alignItems: 'center', justifyContent: 'center' }}>
                <Text variant="label" color="primaryText">{item.index}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text variant="bodyStrong">{item.n[1]}</Text>
                <Text variant="caption" color="textMuted">{item.n[2]}</Text>
              </View>
              <ArabicText size={24} align="right">{item.n[0]}</ArabicText>
            </View>
          </Card>
        )}
        ListFooterComponent={
          <Text variant="caption" color="textMuted" style={{ marginTop: 8 }}>
            Please have a qualified scholar review the names and meanings before you publish the app.
          </Text>
        }
      />
    </Screen>
  );
}
