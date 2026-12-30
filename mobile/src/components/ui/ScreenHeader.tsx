import type { ReactNode } from 'react';
import { View } from 'react-native';
import { router } from 'expo-router';
import { IconButton } from './IconButton';
import { Text } from './Text';

interface ScreenHeaderProps {
  title: string;
  /** Element on the right (e.g. an IconButton). A spacer is used when omitted. */
  right?: ReactNode;
  /** Hide the back button for root screens. */
  hideBack?: boolean;
  /** Use light content on dark or coloured backgrounds. */
  onDark?: boolean;
}

export function ScreenHeader({ title, right, hideBack, onDark }: ScreenHeaderProps) {
  const goBack = () => (router.canGoBack() ? router.back() : router.replace('/'));
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 12,
        paddingBottom: 16,
      }}
    >
      {hideBack ? <View style={{ width: 44 }} /> : <IconButton icon="back" label="Go back" onPress={goBack} tone={onDark ? 'glass' : 'surface'} />}
      <Text variant="title" color={onDark ? 'onDeep' : 'text'} accessibilityRole="header">
        {title}
      </Text>
      {right ?? <View style={{ width: 44 }} />}
    </View>
  );
}
