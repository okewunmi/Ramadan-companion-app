import type { ReactNode } from 'react';
import { ScrollView, View, type StyleProp, type ViewStyle } from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';
import { useTheme } from '@/context/ThemeContext';

interface ScreenProps {
  children: ReactNode;
  /** Wrap content in a ScrollView. */
  scroll?: boolean;
  /** Horizontal and bottom padding. Default true. */
  padded?: boolean;
  /** Which safe-area edges to respect. Tab screens use top only. */
  edges?: Edge[];
  /** Override the background (e.g. full-screen deep colour). */
  background?: string;
  contentStyle?: StyleProp<ViewStyle>;
}

/** Page container used by every screen: safe area, theme background and optional scrolling. */
export function Screen({
  children,
  scroll = false,
  padded = true,
  edges = ['top'],
  background,
  contentStyle,
}: ScreenProps) {
  const { colors } = useTheme();
  const padding: ViewStyle = padded ? { paddingHorizontal: 24, paddingBottom: 24 } : {};

  return (
    <SafeAreaView edges={edges} style={{ flex: 1, backgroundColor: background ?? colors.bg }}>
      {scroll ? (
        <ScrollView
          contentContainerStyle={[padding, contentStyle]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {children}
        </ScrollView>
      ) : (
        <View style={[{ flex: 1 }, padding, contentStyle]}>{children}</View>
      )}
    </SafeAreaView>
  );
}
