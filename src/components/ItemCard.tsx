import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import type { TrackedItem } from '../types';

type Props = {
  item: TrackedItem;
  onRemove: (id: string) => void;
};

export function ItemCard({ item, onRemove }: Props) {
  const onSale =
    item.currentPrice != null &&
    item.originalPrice != null &&
    item.currentPrice < item.originalPrice;

  return (
    <Pressable style={styles.card} onPress={() => Linking.openURL(item.url)}>
      <View style={styles.row}>
        <Text style={styles.title} numberOfLines={2}>
          {item.title}
        </Text>
        <Pressable
          onPress={() => onRemove(item.id)}
          hitSlop={8}
          style={styles.removeBtn}
        >
          <Text style={styles.removeText}>×</Text>
        </Pressable>
      </View>
      <View style={styles.priceRow}>
        <Text style={[styles.price, onSale && styles.salePrice]}>
          {formatPrice(item.currentPrice, item.currency)}
        </Text>
        {onSale && (
          <Text style={styles.originalPrice}>
            {formatPrice(item.originalPrice, item.currency)}
          </Text>
        )}
        {onSale && <Text style={styles.saleBadge}>SALE</Text>}
      </View>
      <Text style={styles.host} numberOfLines={1}>
        {safeHost(item.url)}
      </Text>
    </Pressable>
  );
}

function formatPrice(v: number | null, currency: string): string {
  if (v == null) return '—';
  return `${v.toFixed(2)} ${currency}`;
}

function safeHost(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  title: { flex: 1, fontSize: 16, fontWeight: '600', color: '#111' },
  removeBtn: { paddingHorizontal: 6, marginLeft: 6 },
  removeText: { fontSize: 22, color: '#999', lineHeight: 22 },
  priceRow: { flexDirection: 'row', alignItems: 'center', marginTop: 8, gap: 8 },
  price: { fontSize: 18, fontWeight: '700', color: '#111' },
  salePrice: { color: '#0a7d32' },
  originalPrice: { fontSize: 14, color: '#888', textDecorationLine: 'line-through' },
  saleBadge: {
    backgroundColor: '#0a7d32',
    color: '#fff',
    fontSize: 11,
    fontWeight: '700',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    overflow: 'hidden',
  },
  host: { marginTop: 6, fontSize: 12, color: '#888' },
});
