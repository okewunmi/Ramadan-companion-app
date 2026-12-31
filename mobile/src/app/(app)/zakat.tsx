import { useState } from 'react';
import { Card, Screen, ScreenHeader, Text } from '@/components/ui';
import { MoneyField } from '@/components/forms/MoneyField';
import { useSettings } from '@/context/SettingsContext';
import { calculateZakat, formatMoney, parseAmount, toMinor } from '@/utils/money';

const FIELDS = [
  { key: 'cash', label: 'Cash and savings' },
  { key: 'gold', label: 'Value of gold' },
  { key: 'silver', label: 'Value of silver' },
  { key: 'investments', label: 'Investments and shares' },
  { key: 'business', label: 'Business stock and receivables' },
  { key: 'debts', label: 'Debts you owe now' },
] as const;

export default function ZakatScreen() {
  const { settings } = useSettings();
  const [values, setValues] = useState<Record<string, string>>({});
  const [nisabText, setNisabText] = useState('');

  const n = (k: string) => parseAmount(values[k] ?? '');
  const result = calculateZakat({
    cash: n('cash'), gold: n('gold'), silver: n('silver'), investments: n('investments'), business: n('business'), debts: n('debts'),
    nisab: parseAmount(nisabText),
  });
  const fmt = (v: number) => formatMoney(toMinor(v), settings.currency);

  return (
    <Screen scroll>
      <ScreenHeader title="Zakat" />
      <MoneyField
        label={`Nisab threshold (${settings.currency})`}
        value={nisabText}
        onChangeText={setNisabText}
        hint="Enter today's value of the nisab (commonly the value of 85 g of gold or 595 g of silver). Check a current rate."
      />
      {FIELDS.map((f) => (
        <MoneyField key={f.key} label={f.label} value={values[f.key] ?? ''} onChangeText={(v) => setValues((s) => ({ ...s, [f.key]: v }))} />
      ))}
      <Card tone="deep" radius={24} padding={20} style={{ marginTop: 8 }}>
        <Text variant="caption" color="onDeep">Net zakatable wealth: {fmt(result.net)}</Text>
        <Text variant="caption" color="gold" style={{ marginTop: 4 }}>
          {!parseAmount(nisabText) ? 'Enter the nisab to see whether zakat is due.' : result.due ? 'Zakat is due (2.5%)' : 'Below the nisab, so zakat is not due'}
        </Text>
        <Text variant="display" color="onDeep" style={{ marginTop: 8 }}>{fmt(result.amount)}</Text>
      </Card>
      <Text variant="caption" color="textMuted" style={{ marginTop: 12 }}>
        This is a simple estimate. Rules differ between schools of thought, so please ask a qualified scholar about your case.
      </Text>
    </Screen>
  );
}
