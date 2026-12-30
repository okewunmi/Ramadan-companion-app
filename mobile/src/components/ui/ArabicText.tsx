import type { StyleProp, TextStyle } from 'react-native';
import { Text as RNText } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { fonts } from '@/theme';
import type { TextColor } from './Text';

interface ArabicTextProps {
  children: string;
  size?: number;
  color?: TextColor;
  align?: 'left' | 'center' | 'right';
  bold?: boolean;
  style?: StyleProp<TextStyle>;
}

/** Arabic script in Amiri, right-to-left, with generous line height for diacritics. */
export function ArabicText({ children, size = 26, color = 'primaryText', align = 'right', bold, style }: ArabicTextProps) {
  const { colors } = useTheme();
  return (
    <RNText
      style={[
        {
          fontFamily: bold ? fonts.arabicBold : fonts.arabic,
          fontSize: size,
          lineHeight: size * 1.9,
          color: colors[color],
          textAlign: align,
          writingDirection: 'rtl',
        },
        style,
      ]}
    >
      {children}
    </RNText>
  );
}
