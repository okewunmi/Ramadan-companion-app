import { memo } from 'react';
import { View } from 'react-native';
import { ArabicText, Text } from '@/components/ui';
import { useTheme } from '@/context/ThemeContext';
import type { Ayah } from '@/services/quranApi';

/** One ayah: Arabic, then translation. Memoised so long surahs scroll smoothly. */
export const AyahItem = memo(function AyahItem({ ayah, showTranslation }: { ayah: Ayah; showTranslation: boolean }) {
  const { colors } = useTheme();
  return (
    <View style={{ paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: colors.border }}>
      <View style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: colors.tint, alignItems: 'center', justifyContent: 'center', marginBottom: 8 }}>
        <Text variant="label" color="primaryText">{ayah.numberInSurah}</Text>
      </View>
      <ArabicText size={28} color="text">{ayah.arabic}</ArabicText>
      {showTranslation ? (
        <Text variant="body" color="textMuted" style={{ marginTop: 8 }}>
          {ayah.translation}
        </Text>
      ) : null}
    </View>
  );
});
