// import { useState } from 'react';
// import { ScrollView, Share, TextInput, View } from 'react-native';
// import { ArabicText, Button, Card, Chip, Screen, ScreenHeader, Text } from '@/components/ui';
// import { useAuth } from '@/context/AuthContext';
// import { useTheme } from '@/context/ThemeContext';
// import { fonts } from '@/theme';

// const MESSAGES = [
//   { key: 'classic', label: 'Classic', text: 'Eid Mubarak! May Allah accept our fasting, prayers and good deeds, and fill your home with joy.' },
//   { key: 'family', label: 'Family', text: 'Wishing you and your family a blessed Eid full of love, peace and happiness. Eid Mubarak!' },
//   { key: 'dua', label: 'Dua', text: 'Taqabbal Allahu minna wa minkum. May Allah accept it from us and from you. Eid Mubarak!' },
// ];

// export default function EidCardScreen() {
//   const { colors } = useTheme();
//   const { user } = useAuth();
//   const [selected, setSelected] = useState(MESSAGES[0]!);
//   const [name, setName] = useState('');
//   const from = user?.name?.split(' ')[0] ?? '';

//   const body = `${name.trim() ? `Dear ${name.trim()},\n\n` : ''}${selected.text}${from ? `\n\n- ${from}` : ''}`;

//   return (
//     <Screen scroll>
//       <ScreenHeader title="Eid Cards" />
//       <Card tone="deep" radius={28} padding={24} style={{ alignItems: 'center' }}>
//         <ArabicText size={40} color="gold" align="center">عيد مبارك</ArabicText>
//         <Text variant="title" color="onDeep" align="center" style={{ marginTop: 8 }}>Eid Mubarak</Text>
//         <Text variant="body" color="onDeep" align="center" style={{ marginTop: 12 }}>{body}</Text>
//       </Card>

//       <Text variant="bodyStrong" style={{ marginTop: 20, marginBottom: 8 }}>Message</Text>
//       <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
//         {MESSAGES.map((m) => <Chip key={m.key} label={m.label} selected={m.key === selected.key} onPress={() => setSelected(m)} />)}
//       </ScrollView>

//       <Text variant="bodyStrong" style={{ marginTop: 16, marginBottom: 8 }}>To (optional)</Text>
//       <TextInput
//         value={name}
//         onChangeText={setName}
//         placeholder="Name"
//         placeholderTextColor={colors.textMuted}
//         accessibilityLabel="Recipient name"
//         style={{ height: 48, borderRadius: 14, paddingHorizontal: 14, backgroundColor: colors.surface, color: colors.text, fontFamily: fonts.regular, fontSize: 16 }}
//       />
//       <View style={{ marginTop: 20 }}>
//         <Button label="Share" icon="share" variant="gold" onPress={() => void Share.share({ message: `عيد مبارك\n\n${body}` })} />
//       </View>
//     </Screen>
//   );
// }

import { useRef, useState, type ComponentRef } from 'react';
import { Alert, Pressable, ScrollView, Share, TextInput, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Sharing from 'expo-sharing';
import { captureRef } from 'react-native-view-shot';
import { EID_ART, EidArt, type EidArtKey } from '@/components/eid/EidArt';
import { ArabicText, Button, Chip, Screen, ScreenHeader, Text } from '@/components/ui';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import { fonts } from '@/theme';

const MESSAGES = [
  { key: 'classic', label: 'Classic', text: 'Eid Mubarak! May Allah accept our fasting, prayers and good deeds, and fill your home with joy.' },
  { key: 'family', label: 'Family', text: 'Wishing you and your family a blessed Eid full of love, peace and happiness. Eid Mubarak!' },
  { key: 'dua', label: 'Dua', text: 'Taqabbal Allahu minna wa minkum. May Allah accept it from us and from you. Eid Mubarak!' },
];

/** Card artwork has its own colours, so the shared image looks the same in light and dark mode. */
const BACKGROUNDS = [
  { key: 'royal', label: 'Royal', colors: ['#2E2285', '#5B3FE0'], text: '#FFFFFF', accent: '#FFC25C' },
  { key: 'night', label: 'Night', colors: ['#0B1026', '#2B3A67'], text: '#FFFFFF', accent: '#FFC25C' },
  { key: 'emerald', label: 'Emerald', colors: ['#06382B', '#12805C'], text: '#FFFFFF', accent: '#FFE08A' },
  { key: 'sunset', label: 'Sunset', colors: ['#6A1B4D', '#C2484A'], text: '#FFFFFF', accent: '#FFE3A3' },
  { key: 'gold', label: 'Gold', colors: ['#FFF3D6', '#FFC25C'], text: '#2E2285', accent: '#6B3F00' },
] as const;

export default function EidCardScreen() {
  const { colors } = useTheme();
  const { user } = useAuth();
  const [selected, setSelected] = useState(MESSAGES[0]!);
  const [background, setBackground] = useState<(typeof BACKGROUNDS)[number]>(BACKGROUNDS[0]);
  const [art, setArt] = useState<EidArtKey | null>('mosque');
  const [textOnly, setTextOnly] = useState(false);
  const [sharing, setSharing] = useState(false);
  const [name, setName] = useState('');
  const cardRef = useRef<ComponentRef<typeof View>>(null);
  const from = user?.name?.split(' ')[0] ?? '';

  const body = `${name.trim() ? `Dear ${name.trim()},\n\n` : ''}${selected.text}${from ? `\n\n- ${from}` : ''}`;

  const share = async () => {
    setSharing(true);
    try {
      if (textOnly) {
        await Share.share({ message: `عيد مبارك\n\n${body}` });
      } else {
        const uri = await captureRef(cardRef, { format: 'png', quality: 1, result: 'tmpfile' });
        await Sharing.shareAsync(uri, { mimeType: 'image/png', UTI: 'public.png', dialogTitle: 'Share Eid card' });
      }
    } catch {
      Alert.alert('Could not share', 'Please try again.');
    } finally {
      setSharing(false);
    }
  };

  return (
    <Screen scroll>
      <ScreenHeader title="Eid Cards" />

      <View style={{ flexDirection: 'row', gap: 8, marginBottom: 12 }}>
        <Chip label="Card" selected={!textOnly} onPress={() => setTextOnly(false)} />
        <Chip label="Text only" selected={textOnly} onPress={() => setTextOnly(true)} />
      </View>

      {textOnly ? (
        <View style={{ padding: 20, borderRadius: 20, backgroundColor: colors.surface }}>
          <Text variant="body">{`عيد مبارك\n\n${body}`}</Text>
        </View>
      ) : (
        // The rounded corners sit on the outer view so the saved image has clean edges.
        <View style={{ borderRadius: 28, overflow: 'hidden' }}>
          <View ref={cardRef} collapsable={false}>
            <LinearGradient colors={background.colors} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ padding: 28, alignItems: 'center' }}>
              {art ? <EidArt art={art} color={background.accent} /> : null}
              <ArabicText size={40} align="center" style={{ color: background.accent }}>عيد مبارك</ArabicText>
              <Text variant="title" align="center" style={{ marginTop: 8, color: background.text }}>Eid Mubarak</Text>
              <Text variant="body" align="center" style={{ marginTop: 12, color: background.text }}>{body}</Text>
            </LinearGradient>
          </View>
        </View>
      )}

      {textOnly ? null : (
        <>
          <Text variant="bodyStrong" style={{ marginTop: 20, marginBottom: 8 }}>Background</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 12 }}>
            {BACKGROUNDS.map((b) => (
              <Pressable
                key={b.key}
                accessibilityRole="button"
                accessibilityLabel={`${b.label} background`}
                accessibilityState={{ selected: b.key === background.key }}
                onPress={() => setBackground(b)}
                style={{ padding: 3, borderRadius: 27, borderWidth: 2, borderColor: b.key === background.key ? colors.primary : 'transparent' }}
              >
                <LinearGradient colors={b.colors} style={{ width: 44, height: 44, borderRadius: 22 }} />
              </Pressable>
            ))}
          </ScrollView>

          <Text variant="bodyStrong" style={{ marginTop: 16, marginBottom: 8 }}>Picture</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
            {EID_ART.map((a) => <Chip key={a.key} label={a.label} selected={a.key === art} onPress={() => setArt(a.key)} />)}
            <Chip label="None" selected={art === null} onPress={() => setArt(null)} />
          </ScrollView>
        </>
      )}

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
        <Button label={textOnly ? 'Share text' : 'Share card'} icon="share" variant="gold" loading={sharing} onPress={() => void share()} />
      </View>
    </Screen>
  );
}