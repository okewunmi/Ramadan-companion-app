import { View } from 'react-native';
import { CategoryTile } from '@/components/home/CategoryTile';
import { Screen, ScreenHeader, SectionTitle } from '@/components/ui';
import { FEATURES, type FeatureGroup } from '@/data/features';

const GROUPS: FeatureGroup[] = ['Worship', 'Quran and dua', 'Ramadan', 'Give and share', 'More'];

/** Every feature, grouped. Driven by data/features.ts so new screens appear here automatically. */
export default function ExploreScreen() {
  return (
    <Screen scroll>
      <ScreenHeader title="All features" />
      {GROUPS.map((group) => (
        <View key={group}>
          <SectionTitle title={group} />
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
            {FEATURES.filter((f) => f.group === group).map((f) => (
              <View key={f.key} style={{ width: '30.5%' }}>
                <CategoryTile feature={f} height={104} />
              </View>
            ))}
          </View>
        </View>
      ))}
    </Screen>
  );
}
