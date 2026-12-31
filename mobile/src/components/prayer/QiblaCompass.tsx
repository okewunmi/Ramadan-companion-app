import { View } from 'react-native';
import Svg, { Circle, Line, Polygon, Text as SvgText } from 'react-native-svg';
import { useTheme } from '@/context/ThemeContext';

interface QiblaCompassProps {
  /** Bearing from north to the Kaaba, degrees. */
  qibla: number;
  /** Device heading, or null if there is no compass. */
  heading: number | null;
  size?: number;
}

/** A dial that turns opposite to the phone, so the gold arrow always points at the Kaaba. */
export function QiblaCompass({ qibla, heading, size = 280 }: QiblaCompassProps) {
  const { colors } = useTheme();
  const c = size / 2;
  const dialRotation = -(heading ?? 0);
  const arrowRotation = qibla;

  return (
    <View style={{ width: size, height: size }} accessible accessibilityLabel={`Qibla is ${Math.round(qibla)} degrees from north`}>
      <Svg width={size} height={size}>
        <Circle cx={c} cy={c} r={c - 4} fill={colors.surface} stroke={colors.border} strokeWidth={4} />
        {/* Rotating dial with N, E, S, W marks. */}
        <DialMarks c={c} rotation={dialRotation} color={colors.textMuted} north={colors.danger} />
        {/* Arrow pointing to Qibla, fixed relative to the dial. */}
        <ArrowGroup c={c} rotation={dialRotation + arrowRotation} fill={colors.goldStrong} stroke={colors.primary} />
        <Circle cx={c} cy={c} r={8} fill={colors.primary} />
      </Svg>
    </View>
  );
}

function DialMarks({ c, rotation, color, north }: { c: number; rotation: number; color: string; north: string }) {
  const labels = [
    { t: 'N', a: 0 },
    { t: 'E', a: 90 },
    { t: 'S', a: 180 },
    { t: 'W', a: 270 },
  ];
  return (
    <>
      {labels.map(({ t, a }) => {
        const rad = ((a + rotation - 90) * Math.PI) / 180;
        const r = c - 28;
        return (
          <SvgText
            key={t}
            x={c + r * Math.cos(rad)}
            y={c + r * Math.sin(rad) + 6}
            fontSize={18}
            fontWeight="bold"
            textAnchor="middle"
            fill={t === 'N' ? north : color}
          >
            {t}
          </SvgText>
        );
      })}
    </>
  );
}

function ArrowGroup({ c, rotation, fill, stroke }: { c: number; rotation: number; fill: string; stroke: string }) {
  const rad = ((rotation - 90) * Math.PI) / 180;
  const len = c - 58;
  const tip = { x: c + len * Math.cos(rad), y: c + len * Math.sin(rad) };
  const perp = rad + Math.PI / 2;
  const w = 14;
  const base = { x: c + 20 * Math.cos(rad), y: c + 20 * Math.sin(rad) };
  const left = { x: base.x + w * Math.cos(perp), y: base.y + w * Math.sin(perp) };
  const right = { x: base.x - w * Math.cos(perp), y: base.y - w * Math.sin(perp) };
  return (
    <>
      <Line x1={c} y1={c} x2={base.x} y2={base.y} stroke={stroke} strokeWidth={4} />
      <Polygon points={`${tip.x},${tip.y} ${left.x},${left.y} ${right.x},${right.y}`} fill={fill} stroke={stroke} strokeWidth={2} />
    </>
  );
}
