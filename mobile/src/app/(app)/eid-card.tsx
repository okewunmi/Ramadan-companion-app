import { useState } from 'react';
import { ScrollView, Share, TextInput, View } from 'react-native';
import { ArabicText, Button, Card, Chip, Screen, ScreenHeader, Text } from '@/components/ui';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import { fonts } from '@/theme';

const MESSAGES = [
  { key: 'classic', label: 'Classic', text: 'Eid Mubarak! May Allah accept our fasting, prayers and good deeds, and fill your home with joy.' },
  { key: 'family', label: 'Family', text: 'Wishing you and your family a blessed Eid full of love, peace and happiness. Eid Mubarak!' },
  { key: 'dua', label: 'Dua', text: 'Taqabbal Allahu minna wa minkum. May Allah accept it from us and from you. Eid Mubarak!' },
];

export default function EidCardScreen() {
  const { colors } = useTheme();
  const { user } = useAuth();
  const [selected, setSelected] = useState(MESSAGES[0]!);
  const [name, setName] = useState('');
  const from = user?.name?.split(' ')[0] ?? '';

  const body = `${name.trim() ? `Dear ${name.trim()},\n\n` : ''}${selected.text}${from ? `\n\n- ${from}` : ''}`;

  return (
    <Screen scroll>
      <ScreenHeader title="Eid Cards" />
      <Card tone="deep" radius={28} padding={24} style={{ alignItems: 'center' }}>
        <ArabicText size={40} color="gold" align="center">عيد مبارك</ArabicText>
        <Text variant="title" color="onDeep" align="center" style={{ marginTop: 8 }}>Eid Mubarak</Text>
        <Text variant="body" color="onDeep" align="center" style={{ marginTop: 12 }}>{body}</Text>
      </Card>

      <Text variant="bodyStrong" style={{ marginTop: 20, marginBottom: 8 }}>Message</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
        {MESSAGES.map((m) => <Chip key={m.key} label={m.label} selected={m.key === selected.key} onPress={() => setSelected(m)} />)}
      </ScrollView>

      <Text variant="bodyStrong" style={{ marginTop: 16, marginBottom: 8 }}>To (optional)</Text>
      <TextInput
        value={name}
        onChangeText={setName}
        placeholder="Name"
        placeholderTextColor={colors.textMuted}
        accessibilityLabel="Recipient name"
        style={{ height: 48, borderRadius: 14, paddingHorizontal: 14, backgroundColor: colors.surface, color: colors.text, fontFamily: fonts.regular, fontSize: 16 }}
      />
      <View style={{ marginTop: 20 }}>
        <Button label="Share" icon="share" variant="gold" onPress={() => void Share.share({ message: `عيد مبارك\n\n${body}` })} />
      </View>
    </Screen>
  );
}
