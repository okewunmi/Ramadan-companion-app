// import type { ReactNode } from 'react';
// import { View } from 'react-native';
// import { Card, Text, type CardTone, type TextColor } from '@/components/ui';

// interface StatCardProps {
//   title: string;
//   /** Large value, e.g. "03:40". */
//   value: string;
//   /** Small unit next to the value, e.g. "am". */
//   unit?: string;
//   /** Highlighted line under the title, e.g. the prayer name. */
//   highlight?: string;
//   tone: CardTone;
//   /** Decorative illustration placed bottom-right. */
//   art?: ReactNode;
//   onPress?: () => void;
//   accessibilityLabel?: string;
// }

// const textColors: Record<CardTone, { title: TextColor; value: TextColor; highlight: TextColor }> = {
//   surface: { title: 'text', value: 'text', highlight: 'primaryText' },
//   tint: { title: 'text', value: 'primaryText', highlight: 'primaryText' },
//   deep: { title: 'onDeep', value: 'onDeep', highlight: 'gold' },
//   primary: { title: 'onPrimary', value: 'onPrimary', highlight: 'gold' },
//   peach: { title: 'text', value: 'peachText', highlight: 'peachText' },
//   mint: { title: 'text', value: 'mintText', highlight: 'mintText' },
// };

// /** One of the four summary tiles on Home (Sehri, Remaining, Next prayer, Iftar). */
// export function StatCard({ title, value, unit, highlight, tone, art, onPress, accessibilityLabel }: StatCardProps) {
//   const c = textColors[tone];
//   return (
//     <Card
//       tone={tone}
//       radius={26}
//       onPress={onPress}
//       accessibilityLabel={accessibilityLabel ?? `${title} ${highlight ?? ''} ${value} ${unit ?? ''}`.trim()}
//       style={{ flex: 1, height: 150, justifyContent: 'space-between' }}
//     >
//       <View>
//         <Text variant="bodyStrong" color={c.title}>
//           {title}
//         </Text>
//         {highlight ? (
//           <Text variant="heading" color={c.highlight}>
//             {highlight}
//           </Text>
//         ) : null}
//       </View>
//       <View style={{ flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between' }}>
//         <Text variant="title" color={c.value} style={{ fontSize: 24 }}>
//           {value}
//           {unit ? <Text variant="caption" color={c.value}>{` ${unit}`}</Text> : null}
//         </Text>
//         {art}
//       </View>
//     </Card>
//   );
// }


import type { ReactNode } from 'react';
import { View } from 'react-native';
import { Card, Text, type CardTone, type TextColor } from '@/components/ui';

interface StatCardProps {
  title: string;
  /** Large value, e.g. "03:40". */
  value: string;
  /** Small unit next to the value, e.g. "am". */
  unit?: string;
  /** Highlighted line under the title, e.g. the prayer name. */
  highlight?: string;
  tone: CardTone;
  /** Decorative illustration on the right side of the card. */
  art?: ReactNode;
  onPress?: () => void;
  accessibilityLabel?: string;
}

const textColors: Record<CardTone, { title: TextColor; value: TextColor; highlight: TextColor }> = {
  surface: { title: 'text', value: 'text', highlight: 'primaryText' },
  tint: { title: 'text', value: 'primaryText', highlight: 'primaryText' },
  deep: { title: 'onDeep', value: 'onDeep', highlight: 'gold' },
  primary: { title: 'onPrimary', value: 'onPrimary', highlight: 'gold' },
  peach: { title: 'text', value: 'peachText', highlight: 'peachText' },
  mint: { title: 'text', value: 'mintText', highlight: 'mintText' },
};

/** One of the four summary tiles on Home (Sehri, Remaining, Next prayer, Iftar). */
export function StatCard({ title, value, unit, highlight, tone, art, onPress, accessibilityLabel }: StatCardProps) {
  const c = textColors[tone];
  const valueText = (
    <Text variant="title" color={c.value} style={{ fontSize: 24 }}>
      {value}
      {unit ? <Text variant="caption" color={c.value}>{` ${unit}`}</Text> : null}
    </Text>
  );
  return (
    <Card
      tone={tone}
      radius={26}
      onPress={onPress}
      accessibilityLabel={accessibilityLabel ?? `${title} ${highlight ?? ''} ${value} ${unit ?? ''}`.trim()}
      style={{ flex: 1, height: 150, justifyContent: 'space-between' }}
    >
      <View>
        <Text variant="bodyStrong" color={c.title}>
          {title}
        </Text>
        {highlight ? (
          <Text variant="heading" color={c.highlight}>
            {highlight}
          </Text>
        ) : (
          valueText
        )}
      </View>
      {highlight ? valueText : null}
      {/* Cards with a highlight show the art mid-right; the others show it bottom-right. */}
      {art ? (
        <View pointerEvents="none" style={[{ position: 'absolute', right: 12 }, highlight ? { top: 46 } : { bottom: 14 }]}>
          {art}
        </View>
      ) : null}
    </Card>
  );
}