import { Pressable, ScrollView, View } from 'react-native';
import { Chip, IconButton, Ring, Screen, ScreenHeader, Text } from '@/components/ui';
import { useTheme } from '@/context/ThemeContext';
import { TASBIH_PRESETS, useTasbih } from '@/hooks/useTasbih';

export default function TasbihScreen() {
  const { colors } = useTheme();
  const { preset, presetIndex, count, increment, reset, selectPreset } = useTasbih();

  return (
    <Screen>
      <ScreenHeader title="Tasbih" right={<IconButton icon="refresh" label="Reset counter" onPress={reset} />} />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }} style={{ flexGrow: 0 }}>
        {TASBIH_PRESETS.map((p, i) => (
          <Chip key={p.label} label={p.label} selected={i === presetIndex} onPress={() => selectPreset(i)} />
        ))}
      </ScrollView>

      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <Pressable
          onPress={increment}
          accessibilityRole="button"
          accessibilityLabel={`Count ${preset.label}. Current ${count} of ${preset.target}. Double tap to add one.`}
        >
          <Ring progress={count / preset.target} size={280} strokeWidth={18} color={colors.primary} trackColor={colors.tint}>
            <Text variant="display" style={{ fontSize: 72, lineHeight: 80 }}>
              {count}
            </Text>
            <Text variant="body" color="textMuted">
              of {preset.target}
            </Text>
          </Ring>
        </Pressable>
        <Text variant="heading" color="primaryText" style={{ marginTop: 24 }}>
          {preset.label}
        </Text>
        <Text variant="caption" color="textMuted" style={{ marginTop: 4 }}>
          Tap the ring to count
        </Text>
      </View>
    </Screen>
  );
}
