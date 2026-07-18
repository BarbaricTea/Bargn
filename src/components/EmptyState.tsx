import { StyleSheet, Text, View } from 'react-native';

export function EmptyState() {
  return (
    <View style={styles.wrap}>
      <Text style={styles.emoji}>🏷️</Text>
      <Text style={styles.title}>No items tracked yet</Text>
      <Text style={styles.subtitle}>
        Tap the + button below to paste a product link. Bargn will watch the price and
        notify you when it drops.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32 },
  emoji: { fontSize: 48, marginBottom: 12 },
  title: { fontSize: 18, fontWeight: '600', color: '#111', marginBottom: 6 },
  subtitle: { fontSize: 14, color: '#666', textAlign: 'center', lineHeight: 20 },
});
