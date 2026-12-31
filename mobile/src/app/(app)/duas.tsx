import { useState } from 'react';
import { ScrollView, Share, View } from 'react-native';
import { ArabicText, Card, Chip, IconButton, Screen, ScreenHeader, Text } from '@/components/ui';
import { DUA_CATEGORIES, DUAS, type DuaCategory } from '@/data/duas';

export default function DuasScreen() {
  const [category, setCategory] = useState<DuaCategory>('ramadan');
  const list = DUAS.filter((d) => d.category === category);

  return (
    <Screen scroll>
      <ScreenHeader title="Duas" />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, paddingBottom: 16 }}>
        {DUA_CATEGORIES.map((c) => (
          <Chip key={c.key} label={c.label} selected={c.key === category} onPress={() => setCategory(c.key)} />
        ))}
      </ScrollView>

      <View style={{ gap: 12 }}>
        {list.map((dua) => (
          <Card key={dua.id}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <Text variant="heading">{dua.title}</Text>
              <IconButton
                icon="share"
                label={`Share ${dua.title}`}
                tone="tint"
                size={40}
                onPress={() => void Share.share({ message: `${dua.arabic}\n\n${dua.translation}\n(${dua.source})` })}
              />
            </View>
            <ArabicText style={{ marginVertical: 8 }}>{dua.arabic}</ArabicText>
            <Text variant="body" color="textMuted">
              {dua.translation}
            </Text>
            <Text variant="label" color="primaryText" style={{ marginTop: 8 }}>
              {dua.source}
            </Text>
          </Card>
        ))}
      </View>
      <Text variant="caption" color="textMuted" style={{ marginTop: 16 }}>
        Please have a qualified scholar review this content before you publish the app.
      </Text>
    </Screen>
  );
}
