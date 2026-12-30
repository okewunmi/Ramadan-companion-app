import { Text as RNText, type TextProps as RNTextProps } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { typography, type Colors, type TextVariant } from '@/theme';

export type TextColor = keyof Pick<
  Colors,
  'text' | 'textMuted' | 'primaryText' | 'onPrimary' | 'onDeep' | 'gold' | 'peachText' | 'mintText' | 'danger'
>;

interface TextProps extends RNTextProps {
  variant?: TextVariant;
  color?: TextColor;
  align?: 'left' | 'center' | 'right';
}

/** The only text component screens should use. Applies font, size and theme colour. */
export function Text({ variant = 'body', color = 'text', align, style, ...rest }: TextProps) {
  const { colors } = useTheme();
  return (
    <RNText
      {...rest}
      style={[typography[variant], { color: colors[color] }, align ? { textAlign: align } : null, style]}
    />
  );
}
