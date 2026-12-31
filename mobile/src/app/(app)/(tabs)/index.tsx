import { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { router } from 'expo-router';
import { CategoryTile } from '@/components/home/CategoryTile';
import { DuaCard } from '@/components/home/DuaCard';
import { StatCard } from '@/components/home/StatCard';
import { SideMenu } from '@/components/layout/SideMenu';
import { Icon, IconButton, Screen, SectionTitle, Text } from '@/components/ui';
import { useTheme } from '@/context/ThemeContext';
import { useNextPrayer, usePrayer } from '@/context/PrayerContext';
import { FEATURES, HOME_FEATURE_KEYS } from '@/data/features';
import { duaOfTheDay } from '@/data/duas';
import { formatCountdown, formatDate, formatTime } from '@/utils/date';
import { formatHijri } from '@/utils/hijri';

export default function HomeScreen() {
  const { colors } = useTheme();
  const { today, hijriToday } = usePrayer();
  const { next, msRemaining, now } = useNextPrayer();
  const [menuOpen, setMenuOpen] = useState(false);

  const homeFeatures = HOME_FEATURE_KEYS.map((k) => FEATURES.find((f) => f.key === k)).filter(
    (f): f is NonNullable<typeof f> => !!f,
  );

  return (
    <Screen scroll>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', paddingTop: 12 }}>
        <IconButton icon="menu" label="Open menu" onPress={() => setMenuOpen(true)} />
        <View style={{ alignItems: 'flex-end' }}>
          <Text variant="heading" accessibilityRole="header">
            {formatDate(now)}
          </Text>
          <Text variant="caption" color="primaryText">
            {formatHijri(hijriToday)}
          </Text>
        </View>
      </View>

      <View style={{ marginTop: 20, gap: 14 }}>
        <View style={{ flexDirection: 'row', gap: 14 }}>
          <StatCard
            title="Sehri ends"
            tone="tint"
            value={formatTime(today.fajr)}
            unit="am"
            art={<Icon name="moon" size={44} color={colors.primaryText} />}
          />
          <StatCard
            title="Remaining"
            highlight={next.label}
            tone="deep"
            value={formatCountdown(msRemaining).slice(0, 5)}
            unit="min"
            art={<Icon name="sun" size={44} color={colors.gold} />}
          />
        </View>
        <View style={{ flexDirection: 'row', gap: 14 }}>
          <StatCard
            title="Next prayer"
            highlight={next.label}
            tone="primary"
            value={formatTime(next.time)}
            unit="pm"
            onPress={() => router.push('/prayer-times')}
            art={<Icon name="cloudSun" size={44} color="#FFFFFF" />}
          />
          <StatCard
            title="Iftar time"
            tone="peach"
            value={formatTime(today.maghrib)}
            onPress={() => router.push('/iftar')}
            unit="pm"
            art={<Icon name="sunset" size={44} color={colors.peachText} />}
          />
        </View>
      </View>

      <DuaCard dua={duaOfTheDay(now)} />

      <SectionTitle title="Categories" actionLabel="See all" onAction={() => router.push('/explore')} />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 12, paddingBottom: 12 }}>
        {homeFeatures.map((f) => (
          <CategoryTile key={f.key} feature={f} width={84} />
        ))}
      </ScrollView>

      <SideMenu visible={menuOpen} onClose={() => setMenuOpen(false)} />
    </Screen>
  );
}
