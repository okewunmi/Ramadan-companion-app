import { ScrollView, View } from 'react-native';
import { Chip, Text } from '@/components/ui';

interface OptionPickerProps<T extends string | number> {
  title: string;
  options: readonly { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}

/** A titled, horizontally scrolling row of chips for choosing one value. */
export function OptionPicker<T extends string | number>({ title, options, value, onChange }: OptionPickerProps<T>) {
  return (
    <View style={{ paddingVertical: 12 }}>
      <Text variant="bodyStrong" style={{ paddingHorizontal: 16, marginBottom: 8 }}>
        {title}
      </Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, paddingHorizontal: 16 }}>
        {options.map((o) => (
          <Chip key={String(o.value)} label={o.label} selected={o.value === value} onPress={() => onChange(o.value)} />
        ))}
      </ScrollView>
    </View>
  );
}
