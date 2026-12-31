import { useEffect } from 'react';
import { View } from 'react-native';
import { QiblaCompass } from '@/components/prayer/QiblaCompass';
import { Button, Card, Screen, ScreenHeader, Text } from '@/components/ui';
import { useLocation } from '@/context/LocationContext';
import { useHeading } from '@/hooks/useHeading';
import { qiblaBearing } from '@/utils/prayer';

export default function QiblaScreen() {
  const { coords, label, permission, usingDefault, requestPermission } = useLocation();
  const heading = useHeading(permission === 'granted');
  const bearing = qiblaBearing(coords);

  useEffect(() => {
    if (permission === 'unknown') void requestPermission();
  }, [permission, requestPermission]);

  return (
    <Screen scroll>
      <ScreenHeader title="Qibla" />
      <View style={{ alignItems: 'center', marginTop: 8 }}>
        <QiblaCompass qibla={bearing} heading={heading} />
        <Text variant="display" style={{ marginTop: 20 }}>
          {Math.round(bearing)}°
        </Text>
        <Text variant="body" color="textMuted">
          from north, clockwise
        </Text>
      </View>

      <Card tone="tint" style={{ marginTop: 24 }}>
        <Text variant="bodyStrong">{label}</Text>
        <Text variant="caption" color="textMuted" style={{ marginTop: 4 }}>
          {usingDefault
            ? 'Using a default city. Allow location for an accurate direction.'
            : heading === null
              ? 'Compass not available. Use the bearing above with a compass app.'
              : 'Hold your phone flat and away from metal or magnets. Turn until the gold arrow points up.'}
        </Text>
        {permission !== 'granted' ? (
          <View style={{ marginTop: 12 }}>
            <Button label="Allow location" variant="primary" onPress={() => void requestPermission()} />
          </View>
        ) : null}
      </Card>
    </Screen>
  );
}
