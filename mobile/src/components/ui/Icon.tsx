import { MaterialCommunityIcons } from '@expo/vector-icons';
import type { ComponentProps } from 'react';

type Glyph = ComponentProps<typeof MaterialCommunityIcons>['name'];

/** Semantic icon names used across the app, mapped to one icon set. */
const glyphs = {
  home: 'home-outline',
  calendar: 'calendar-month-outline',
  bell: 'bell-outline',
  settings: 'tune-variant',
  back: 'chevron-left',
  next: 'chevron-right',
  menu: 'menu',
  search: 'magnify',
  pin: 'map-marker-outline',
  check: 'check',
  moon: 'weather-night',
  sun: 'white-balance-sunny',
  sunset: 'weather-sunset',
  cloudSun: 'weather-partly-cloudy',
  compass: 'compass-outline',
  navigate: 'navigation-variant-outline',
  bookmark: 'bookmark-outline',
  globe: 'earth',
  volume: 'volume-high',
  close: 'close',
  heart: 'heart-outline',
  play: 'play',
  pause: 'pause',
  share: 'share-variant-outline',
  star: 'star-outline',
  clock: 'clock-outline',
  list: 'format-list-bulleted',
  book: 'book-open-page-variant-outline',
  grid: 'view-grid-outline',
  flame: 'fire',
  mosque: 'mosque',
  logout: 'logout',
  trash: 'trash-can-outline',
  cash: 'cash',
  food: 'silverware-fork-knife',
  water: 'water-outline',
  gift: 'gift-outline',
  minus: 'minus',
  plus: 'plus',
  refresh: 'refresh',
} as const satisfies Record<string, Glyph>;

export type IconName = keyof typeof glyphs;

interface IconProps {
  name: IconName;
  size?: number;
  color: string;
}

export function Icon({ name, size = 22, color }: IconProps) {
  return <MaterialCommunityIcons name={glyphs[name]} size={size} color={color} accessible={false} />;
}
