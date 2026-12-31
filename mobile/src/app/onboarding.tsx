import { useState } from 'react';
import { View } from 'react-native';
import * as Notifications from 'expo-notifications';
import { OnboardingStep } from '@/components/onboarding/OnboardingStep';
import { ListRow, Screen, Switch } from '@/components/ui';
import { useLocation } from '@/context/LocationContext';
import { useSettings } from '@/context/SettingsContext';
import { useTheme } from '@/context/ThemeContext';

const TOTAL = 3;

export default function OnboardingScreen() {
  const { colors } = useTheme();
  const { settings, update } = useSettings();
  const { requestPermission } = useLocation();
  const [step, setStep] = useState(0);
  const [busy, setBusy] = useState(false);

  const next = () => setStep((s) => Math.min(s + 1, TOTAL - 1));

  const allowLocation = async () => {
    setBusy(true);
    try {
      await requestPermission();
    } finally {
      setBusy(false);
      next();
    }
  };

  const finish = async () => {
    setBusy(true);
    try {
      await Notifications.requestPermissionsAsync();
    } finally {
      setBusy(false);
      // The route guard sees onboarded = true and moves to the main app.
      update({ onboarded: true });
    }
  };

  return (
    <Screen edges={['bottom']} padded={false}>
      {step === 0 && (
        <OnboardingStep
          icon="mosque"
          title="Welcome to your Ramadan companion"
          body="Prayer times, Sehri and Iftar countdowns, Quran, duas and more, all in one calm place."
          step={0}
          total={TOTAL}
          primaryLabel="Next"
          onPrimary={next}
        />
      )}
      {step === 1 && (
        <OnboardingStep
          icon="pin"
          title="Set your location"
          body="We use it to work out accurate prayer, Sehri and Iftar times and the Qibla direction for where you are. It stays on your phone."
          step={1}
          total={TOTAL}
          primaryLabel="Allow location"
          onPrimary={allowLocation}
          loading={busy}
          secondaryLabel="Maybe later"
          onSecondary={next}
        />
      )}
      {step === 2 && (
        <OnboardingStep
          icon="bell"
          title="Never miss a moment"
          body="Choose which reminders you want. You can change these any time in Settings."
          step={2}
          total={TOTAL}
          primaryLabel="Get started"
          onPrimary={finish}
          loading={busy}
        >
          <View style={{ marginTop: 16, backgroundColor: colors.surface, borderRadius: 20, overflow: 'hidden' }}>
            <ListRow
              title="Adhan reminders"
              right={
                <Switch
                  label="Adhan reminders"
                  value={settings.reminders.adhan}
                  onValueChange={(v) => update({ reminders: { ...settings.reminders, adhan: v } })}
                />
              }
            />
            <ListRow
              title="Suhoor reminder"
              borderTop
              right={
                <Switch
                  label="Suhoor reminder"
                  value={settings.reminders.suhoor}
                  onValueChange={(v) => update({ reminders: { ...settings.reminders, suhoor: v } })}
                />
              }
            />
            <ListRow
              title="Iftar reminder"
              borderTop
              right={
                <Switch
                  label="Iftar reminder"
                  value={settings.reminders.iftar}
                  onValueChange={(v) => update({ reminders: { ...settings.reminders, iftar: v } })}
                />
              }
            />
          </View>
        </OnboardingStep>
      )}
    </Screen>
  );
}
