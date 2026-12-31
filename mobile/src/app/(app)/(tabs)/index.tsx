import { View } from 'react-native';
import { Button, Screen, Text } from '@/components/ui';
import { useAuth } from '@/context/AuthContext';

// Temporary placeholder. The real Home screen arrives in a later commit.
export default function HomeScreen() {
  const { user, signOut } = useAuth();
  return (
    <Screen>
      <View style={{ flex: 1, justifyContent: 'center', gap: 16 }}>
        <Text variant="title">Assalamu alaikum{user?.name ? `, ${user.name}` : ''}</Text>
        <Button label="Sign out" variant="tint" onPress={signOut} />
      </View>
    </Screen>
  );
}
