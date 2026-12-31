import { Modal, Pressable, ScrollView, View } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon, IconButton, Switch, Text } from '@/components/ui';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import { FEATURES } from '@/data/features';

interface SideMenuProps {
  visible: boolean;
  onClose: () => void;
}

/** Slide-in navigation drawer opened from the Home header. Built on Modal, so it needs no extra native modules. */
export function SideMenu({ visible, onClose }: SideMenuProps) {
  const { colors, isDark, setPreference } = useTheme();
  const { user, signOut } = useAuth();
  const insets = useSafeAreaInsets();

  const go = (href: string) => {
    onClose();
    router.push(href);
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose} statusBarTranslucent>
      <View style={{ flex: 1, flexDirection: 'row' }}>
        <View
          accessibilityViewIsModal
          style={{
            width: 300,
            backgroundColor: colors.surface,
            borderTopRightRadius: 32,
            borderBottomRightRadius: 32,
            paddingTop: insets.top + 16,
            paddingBottom: insets.bottom + 16,
            paddingHorizontal: 16,
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 8, paddingBottom: 16 }}>
            <View style={{ width: 56, height: 56, borderRadius: 20, backgroundColor: colors.tint, alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="moon" size={30} color={colors.primaryText} />
            </View>
            <View style={{ flex: 1 }}>
              <Text variant="heading" numberOfLines={1}>
                {user?.name ?? 'Ramadan Companion'}
              </Text>
              <Text variant="caption" color="textMuted" numberOfLines={1}>
                {user?.email ?? ''}
              </Text>
            </View>
            <IconButton icon="close" label="Close menu" tone="tint" onPress={onClose} />
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>
            <MenuItem icon="home" label="Home" onPress={() => go('/')} />
            <MenuItem icon="grid" label="All features" onPress={() => go('/explore')} />
            {FEATURES.filter((f) => f.key !== 'settings').map((f) => (
              <MenuItem key={f.key} icon={f.icon} label={f.title} onPress={() => go(f.href)} />
            ))}
            <MenuItem icon="settings" label="Settings" onPress={() => go('/settings')} />
          </ScrollView>

          <View style={{ borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 12, gap: 4 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 12, minHeight: 48 }}>
              <Text variant="bodyStrong">Dark mode</Text>
              <Switch label="Dark mode" value={isDark} onValueChange={(v) => setPreference(v ? 'dark' : 'light')} />
            </View>
            <MenuItem
              icon="logout"
              label="Sign out"
              onPress={() => {
                onClose();
                void signOut();
              }}
            />
          </View>
        </View>

        {/* Tapping the dimmed area closes the menu. */}
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Close menu"
          onPress={onClose}
          style={{ flex: 1, backgroundColor: colors.overlay }}
        />
      </View>
    </Modal>
  );
}

function MenuItem({ icon, label, onPress }: { icon: Parameters<typeof Icon>[0]['name']; label: string; onPress: () => void }) {
  const { colors } = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => ({
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
        minHeight: 48,
        paddingHorizontal: 12,
        borderRadius: 16,
        backgroundColor: pressed ? colors.tint : 'transparent',
      })}
    >
      <Icon name={icon} size={20} color={colors.primaryText} />
      <Text variant="bodyStrong">{label}</Text>
    </Pressable>
  );
}
