import { Alert, View } from 'react-native';
import { OptionPicker } from '@/components/settings/OptionPicker';
import { Button, Card, ListRow, Screen, ScreenHeader, SectionTitle, Switch, Text } from '@/components/ui';
import { useAuth } from '@/context/AuthContext';
import { useLocation } from '@/context/LocationContext';
import { useSettings } from '@/context/SettingsContext';
import { useTheme, type ThemePreference } from '@/context/ThemeContext';
import { RECITERS } from '@/data/reciters';
import { CALC_METHODS, type AppSettings } from '@/types/settings';

const THEMES: { value: ThemePreference; label: string }[] = [
  { value: 'system', label: 'System' },
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
];
const METHODS = CALC_METHODS.map((m) => ({ value: m, label: m }));
const MADHABS = [
  { value: 'shafi', label: "Shafi'i, Maliki, Hanbali" },
  { value: 'hanafi', label: 'Hanafi' },
] as const;
const OFFSETS = [-2, -1, 0, 1, 2].map((n) => ({ value: n, label: n > 0 ? `+${n}` : String(n) }));
const CURRENCIES = ['NGN', 'USD', 'GBP', 'EUR', 'SAR', 'AED'].map((c) => ({ value: c, label: c }));

export default function SettingsScreen() {
  const { preference, setPreference } = useTheme();
  const { settings, update } = useSettings();
  const { user, signOut, deleteAccount } = useAuth();
  const { label, usingDefault, refresh } = useLocation();

  const setReminder = (key: keyof AppSettings['reminders'], value: boolean) =>
    update({ reminders: { ...settings.reminders, [key]: value } });

  const confirmDelete = () =>
    Alert.alert(
      'Delete account?',
      'This permanently deletes your account and all synced data (settings, deeds, fasting log, Khatm plan and giving log). This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => void deleteAccount() },
      ],
    );

  return (
    <Screen scroll>
      <ScreenHeader title="Settings" hideBack />

      <Card tone="tint">
        <Text variant="heading">{user?.name ?? 'Signed in'}</Text>
        <Text variant="caption" color="textMuted">
          {user?.email}
        </Text>
      </Card>

      <SectionTitle title="Appearance" />
      <Card padding={0}>
        <OptionPicker title="Theme" options={THEMES} value={preference} onChange={setPreference} />
      </Card>

      <SectionTitle title="Prayer calculation" />
      <Card padding={0}>
        <OptionPicker title="Method" options={METHODS} value={settings.calcMethod} onChange={(calcMethod) => update({ calcMethod })} />
        <OptionPicker title="Asr (madhab)" options={MADHABS} value={settings.madhab} onChange={(madhab) => update({ madhab })} />
        <OptionPicker
          title="Hijri date adjustment (days)"
          options={OFFSETS}
          value={settings.hijriOffset}
          onChange={(hijriOffset) => update({ hijriOffset })}
        />
      </Card>

      <SectionTitle title="Quran audio" />
      <Card padding={0}>
        <OptionPicker title="Reciter" options={RECITERS} value={settings.reciter} onChange={(reciter) => update({ reciter })} />
      </Card>

      <SectionTitle title="Reminders" />
      <Card padding={0}>
        <ListRow icon="bell" title="Prayer alerts" right={<Switch label="Prayer alerts" value={settings.reminders.adhan} onValueChange={(v) => setReminder('adhan', v)} />} />
        <ListRow borderTop icon="moon" title="Sehri reminder" subtitle="30 minutes before Fajr" right={<Switch label="Sehri reminder" value={settings.reminders.suhoor} onValueChange={(v) => setReminder('suhoor', v)} />} />
        <ListRow borderTop icon="sunset" title="Iftar reminder" subtitle="10 minutes before Maghrib" right={<Switch label="Iftar reminder" value={settings.reminders.iftar} onValueChange={(v) => setReminder('iftar', v)} />} />
        <ListRow borderTop icon="heart" title="Dua reminder" right={<Switch label="Dua reminder" value={settings.reminders.dua} onValueChange={(v) => setReminder('dua', v)} />} />
      </Card>

      <SectionTitle title="Location and giving" />
      <Card padding={0}>
        <ListRow
          icon="pin"
          title={label}
          subtitle={usingDefault ? 'Default city. Tap to use your location.' : 'Tap to refresh your location'}
          onPress={() => void refresh()}
          chevron
        />
        <OptionPicker title="Currency" options={CURRENCIES} value={settings.currency} onChange={(currency) => update({ currency })} />
      </Card>

      <SectionTitle title="Account" />
      <View style={{ gap: 12 }}>
        <Button label="Sign out" variant="tint" icon="logout" onPress={() => void signOut()} />
        <Button label="Delete account" variant="ghost" icon="trash" onPress={confirmDelete} />
      </View>
    </Screen>
  );
}
