import { View } from 'react-native';
import { Button, Card, Chip, ErrorView, LoadingView, ProgressBar, Ring, Screen, ScreenHeader, SectionTitle, Text } from '@/components/ui';
import { useTheme } from '@/context/ThemeContext';
import { useKhatm } from '@/hooks/useKhatm';
import { toDayKey } from '@/utils/date';
import { khatmProgress, TOTAL_PAGES } from '@/utils/khatm';
import { ScrollView } from 'react-native';

const GOALS = [10, 15, 20, 30, 60];

export default function KhatmScreen() {
  const { colors } = useTheme();
  const { plan, isLoading, isError, refetch, save } = useKhatm();

  if (isLoading) return <Screen><ScreenHeader title="Khatm Planner" /><LoadingView /></Screen>;
  if (isError) return <Screen><ScreenHeader title="Khatm Planner" /><ErrorView message="Could not load your plan." onRetry={() => void refetch()} /></Screen>;

  if (!plan) {
    return (
      <Screen scroll>
        <ScreenHeader title="Khatm Planner" />
        <Text variant="body" color="textMuted">
          Choose how many days you want to take to finish the whole Quran ({TOTAL_PAGES} pages).
        </Text>
        <SectionTitle title="Finish in" />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
          {GOALS.map((d) => (
            <Chip key={d} label={`${d} days`} onPress={() => save({ goalDays: d, startedOn: toDayKey(new Date()), pagesRead: 0 })} />
          ))}
        </ScrollView>
      </Screen>
    );
  }

  const p = khatmProgress(plan, new Date());
  const setPages = (pagesRead: number) => save({ ...plan, pagesRead: Math.max(0, Math.min(TOTAL_PAGES, pagesRead)) });
  const status = p.aheadBy >= 0 ? `${p.aheadBy} pages ahead` : `${-p.aheadBy} pages behind`;

  return (
    <Screen scroll>
      <ScreenHeader title="Khatm Planner" />
      <Card tone="deep" radius={28} padding={20} style={{ alignItems: 'center' }}>
        <Ring progress={p.fraction} size={160} strokeWidth={14} color={colors.gold} trackColor={colors.tintStrong}>
          <Text variant="display" color="onDeep">{Math.round(p.fraction * 100)}%</Text>
          <Text variant="caption" color="onDeep">{plan.pagesRead} / {TOTAL_PAGES}</Text>
        </Ring>
        <Text variant="bodyStrong" color="gold" style={{ marginTop: 12 }}>Day {p.dayNumber} of {plan.goalDays} • {status}</Text>
      </Card>

      <Card tone="tint" style={{ marginTop: 16 }}>
        <Text variant="heading">Today</Text>
        <Text variant="body" color="textMuted">
          Read about {p.pagesPerDay} pages a day. {p.leftToday > 0 ? `${p.leftToday} pages left to stay on plan.` : 'You are on plan for today.'}
        </Text>
        <ProgressBar progress={Math.min(1, plan.pagesRead / Math.max(1, p.targetByToday))} />
      </Card>

      <View style={{ flexDirection: 'row', gap: 8, marginTop: 16 }}>
        {[1, 5, 10].map((n) => (
          <View key={n} style={{ flex: 1 }}>
            <Button label={`+${n} page${n > 1 ? 's' : ''}`} variant="tint" onPress={() => setPages(plan.pagesRead + n)} />
          </View>
        ))}
      </View>
      <View style={{ marginTop: 12, gap: 8 }}>
        <Button label="Undo 1 page" variant="ghost" onPress={() => setPages(plan.pagesRead - 1)} />
        <Button label="Start a new plan" variant="ghost" onPress={() => save({ goalDays: plan.goalDays, startedOn: toDayKey(new Date()), pagesRead: 0 })} />
      </View>
    </Screen>
  );
}
