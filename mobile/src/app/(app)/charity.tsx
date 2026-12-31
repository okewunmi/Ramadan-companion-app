import { useState } from 'react';
import { Alert, ScrollView, View } from 'react-native';
import { MoneyField } from '@/components/forms/MoneyField';
import { Button, Card, Chip, ErrorView, ListRow, LoadingView, Ring, Screen, ScreenHeader, SectionTitle, Text } from '@/components/ui';
import { useSettings } from '@/context/SettingsContext';
import { useTheme } from '@/context/ThemeContext';
import { useDonations } from '@/hooks/useDonations';
import type { DonationCause } from '@/types/api';
import { toDayKey } from '@/utils/date';
import { formatMoney, parseAmount, toMinor } from '@/utils/money';

const CAUSES: { value: DonationCause; label: string }[] = [
  { value: 'feed', label: 'Feed the fasting' },
  { value: 'zakat_fitr', label: 'Zakat al-Fitr' },
  { value: 'water', label: 'Clean water' },
  { value: 'other', label: 'Other' },
];

export default function CharityScreen() {
  const { colors } = useTheme();
  const { settings } = useSettings();
  const { donations, isLoading, isError, refetch, add, adding, remove } = useDonations();
  const [amount, setAmount] = useState('');
  const [cause, setCause] = useState<DonationCause>('feed');

  if (isLoading) return <Screen><ScreenHeader title="Charity" /><LoadingView /></Screen>;
  if (isError) return <Screen><ScreenHeader title="Charity" /><ErrorView message="Could not load your giving log." onRetry={() => void refetch()} /></Screen>;

  const total = donations.filter((d) => d.currency === settings.currency).reduce((sum, d) => sum + Number(d.amountMinor), 0);
  const goal = settings.charityGoalMinor;

  const submit = () => {
    const value = parseAmount(amount);
    if (!value) return Alert.alert('Enter an amount', 'Please type how much you gave.');
    add({ amountMinor: toMinor(value), currency: settings.currency, cause, givenOn: toDayKey(new Date()) });
    setAmount('');
  };

  return (
    <Screen scroll>
      <ScreenHeader title="Charity" />
      <Card tone="mint" style={{ alignItems: 'center' }} padding={20}>
        <Ring progress={goal > 0 ? total / goal : 0} size={140} strokeWidth={14} color={colors.mintText} trackColor={colors.surface}>
          <Text variant="heading" color="mintText">{goal > 0 ? Math.round((total / goal) * 100) : 0}%</Text>
        </Ring>
        <Text variant="bodyStrong" color="mintText" style={{ marginTop: 12 }}>
          {formatMoney(total, settings.currency)} of {formatMoney(goal, settings.currency)}
        </Text>
      </Card>

      <SectionTitle title="Log a gift" />
      <MoneyField label={`Amount (${settings.currency})`} value={amount} onChangeText={setAmount} />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, paddingBottom: 12 }}>
        {CAUSES.map((c) => <Chip key={c.value} label={c.label} selected={cause === c.value} onPress={() => setCause(c.value)} />)}
      </ScrollView>
      <Button label="Save" variant="primary" loading={adding} onPress={submit} />
      <Text variant="caption" color="textMuted" style={{ marginTop: 8 }}>
        This is a personal log. The app does not move money.
      </Text>

      <SectionTitle title="History" />
      {donations.length === 0 ? <Text variant="body" color="textMuted">Nothing logged yet.</Text> : null}
      <View style={{ borderRadius: 20, overflow: 'hidden', backgroundColor: colors.surface }}>
        {donations.map((d, i) => (
          <ListRow
            key={d.id}
            borderTop={i > 0}
            title={formatMoney(Number(d.amountMinor), d.currency)}
            subtitle={`${CAUSES.find((c) => c.value === d.cause)?.label ?? d.cause} • ${d.givenOn}`}
            icon="heart"
            onPress={() =>
              Alert.alert('Delete this entry?', undefined, [
                { text: 'Cancel', style: 'cancel' },
                { text: 'Delete', style: 'destructive', onPress: () => remove(d.id) },
              ])
            }
          />
        ))}
      </View>
    </Screen>
  );
}
