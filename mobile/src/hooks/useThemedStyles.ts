import { useMemo } from 'react';
import { StyleSheet } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import type { Colors } from '@/theme';

interface ThemeArgs {
  colors: Colors;
  isDark: boolean;
}

/**
 * Builds a StyleSheet from the current theme and memoises it.
 *
 * Usage (define the factory at module level so it is stable):
 *   const makeStyles = ({ colors }: ThemeArgs) => ({ box: { backgroundColor: colors.surface } });
 *   const styles = useThemedStyles(makeStyles);
 */
export function useThemedStyles<T extends StyleSheet.NamedStyles<T>>(factory: (theme: ThemeArgs) => T): T {
  const { colors, isDark } = useTheme();
  return useMemo(() => StyleSheet.create(factory({ colors, isDark })), [factory, colors, isDark]);
}

export type { ThemeArgs };
