import { View } from 'react-native';
import { Button, Card, Text } from '@/components/ui';
import type { FastStatus } from '@/types/api';

interface FastingCheckProps {
  status: FastStatus | undefined;
  onChange: (status: FastStatus | null) => void;
}

const LABELS: Record<FastStatus, string> = { fasted: 'Fasted', missed: 'Missed', excused: 'Excused' };

/** Lets the user mark the selected day as fasted, missed or excused. Tap the active one again to clear it. */
export function FastingCheck({ status, onChange }: FastingCheckProps) {
  return (
    <Card tone="tint" style={{ marginTop: 16 }}>
      <Text variant="heading">Did you fast this day?</Text>
      <View style={{ flexDirection: 'row', gap: 8, marginTop: 12 }}>
        {(['fasted', 'missed', 'excused'] as const).map((s) => (
          <View key={s} style={{ flex: 1 }}>
            <Button
              label={LABELS[s]}
              variant={status === s ? 'primary' : 'ghost'}
              onPress={() => onChange(status === s ? null : s)}
            />
          </View>
        ))}
      </View>
    </Card>
  );
}
