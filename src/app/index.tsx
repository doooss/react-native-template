import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/ui/button';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text accessibilityRole="header" style={styles.title}>
        Template
      </Text>
      <Text style={styles.subtitle}>React Native · Expo</Text>
      <Button>Get started</Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    padding: 24,
    backgroundColor: '#ffffff',
  },
  title: { fontSize: 30, fontWeight: '700', color: '#171717' },
  subtitle: { fontSize: 16, color: '#525252' },
});
