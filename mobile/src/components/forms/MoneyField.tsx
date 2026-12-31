import { TextInput, View } from 'react-native';
import { Text } from '@/components/ui';
import { useTheme } from '@/context/ThemeContext';
import { fonts } from '@/theme';

interface MoneyFieldProps {
  label: string;
  value: string;
  onChangeText: (v: string) => void;
  hint?: string;
}

export function MoneyField({ label, value, onChangeText, hint }: MoneyFieldProps) {
  const { colors } = useTheme();
  return (
    <View style={{ marginBottom: 12 }}>
      <Text variant="bodyStrong" style={{ marginBottom: 6 }}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        keyboardType="decimal-pad"
        placeholder="0"
        placeholderTextColor={colors.textMuted}
        accessibilityLabel={label}
        style={{ height: 48, borderRadius: 14, paddingHorizontal: 14, backgroundColor: colors.surface, color: colors.text, fontFamily: fonts.semibold, fontSize: 16 }}
      />
      {hint ? <Text variant="caption" color="textMuted" style={{ marginTop: 4 }}>{hint}</Text> : null}
    </View>
  );
}
