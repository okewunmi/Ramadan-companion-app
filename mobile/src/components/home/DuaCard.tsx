import { View } from 'react-native';
import { router } from 'expo-router';
import { Card, Icon, Text } from '@/components/ui';
import { useTheme } from '@/context/ThemeContext';
import type { Dua } from '@/data/duas';

export function DuaCard({ dua }: { dua: Dua }) {
  const { colors } = useTheme();
  return (
    <Card onPress={() => router.push('/duas')} accessibilityLabel={`Daily dua: ${dua.title}`} style={{ marginTop: 16 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Text variant="heading">Daily Dua</Text>
        <Icon name="bookmark" size={20} color={colors.primaryText} />
      </View>
      <Text variant="body" color="textMuted" style={{ marginVertical: 8, fontStyle: 'italic' }}>
        {dua.translation}
      </Text>
      <Text variant="label" color="primaryText">
        {dua.source}
      </Text>
    </Card>
  );
}
