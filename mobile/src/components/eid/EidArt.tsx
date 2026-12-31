import Svg, { Path } from 'react-native-svg';

/** Original line art for the Eid card. 'hole' is painted in a see-through white to look like light. */
const SHAPES = {
  mosque: [{ d: 'M20 110V74h12v36ZM168 110V74h12v36ZM20 74l6-16 6 16ZM168 74l6-16 6 16Z', glow: false }, { d: 'M44 110V76h24c0-22 16-28 32-42 16 14 32 20 32 42h24v34h-44V98c0-16-24-16-24 0v12Z', glow: false }, { d: 'M106 8a12 12 0 1 0 8 20 10 10 0 1 1-8-20Z', glow: false }],
  crescent: [{ d: 'M108 12a50 50 0 1 0 34 82 40 40 0 1 1-34-82Z', glow: false }, { d: 'M140 34l4 10 10 4-10 4-4 10-4-10-10-4 10-4ZM52 24l3 7 7 3-7 3-3 7-3-7-7-3 7-3Z', glow: false }],
  lantern: [{ d: 'M98 4h4v14h-4ZM84 30c4-8 12-12 16-14 4 2 12 6 16 14ZM82 34h36l10 30-12 36H84L72 64ZM80 104h40v8H80Z', glow: false }, { d: 'M100 46c10 12 12 20 12 28 0 8-5 14-12 14s-12-6-12-14c0-8 2-16 12-28Z', glow: true }],
  dates: [{ d: 'M40 78h120c-6 22-30 32-60 32S46 100 40 78Z', glow: false }, { d: 'M58 74c-6-14 8-30 18-24s2 24-6 24ZM88 74c-10-18 2-38 14-36s14 26 4 36ZM122 74c-6-4-2-26 10-28s22 14 14 28Z', glow: false }],
};

export type EidArtKey = keyof typeof SHAPES;

export const EID_ART: { key: EidArtKey; label: string }[] = [
  { key: 'mosque', label: 'Mosque' },
  { key: 'crescent', label: 'Crescent' },
  { key: 'lantern', label: 'Lantern' },
  { key: 'dates', label: 'Dates' },
];

export function EidArt({ art, color }: { art: EidArtKey; color: string }) {
  return (
    <Svg width="100%" height={130} viewBox="0 0 200 120">
      {SHAPES[art].map((s) => (
        <Path key={s.d} d={s.d} fill={s.glow ? '#FFFFFF' : color} opacity={s.glow ? 0.7 : 1} />
      ))}
    </Svg>
  );
}