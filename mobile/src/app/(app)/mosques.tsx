import { Linking, Platform, View } from 'react-native';
import { Button, Card, Screen, ScreenHeader, Text } from '@/components/ui';
import { useLocation } from '@/context/LocationContext';

/**
 * Opens the phone's own maps app with a "mosques near me" search.
 * This needs no map SDK or API key, and no data leaves the app.
 */
export default function MosqueFinderScreen() {
  const { coords, label, usingDefault } = useLocation();
  const { latitude, longitude } = coords;

  const openMaps = () => {
    const url = Platform.select({
      ios: `maps:?q=mosque&sll=${latitude},${longitude}`,
      default: `geo:${latitude},${longitude}?q=mosque`,
    })!;
    Linking.openURL(url).catch(() =>
      Linking.openURL(`https://www.google.com/maps/search/mosque/@${latitude},${longitude},14z`),
    );
  };

  return (
    <Screen scroll>
      <ScreenHeader title="Mosque Finder" />
      <Card tone="tint" padding={20}>
        <Text variant="heading">Mosques near {label}</Text>
        <Text variant="body" color="textMuted" style={{ marginTop: 6 }}>
          {usingDefault
            ? 'Your location is not set, so this uses the default city. Allow location in Settings for results near you.'
            : 'Opens your maps app with a search for mosques around your current location.'}
        </Text>
        <View style={{ marginTop: 16 }}>
          <Button label="Open in Maps" icon="navigate" variant="primary" onPress={openMaps} />
        </View>
      </Card>
    </Screen>
  );
}
