import { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { checkPrice } from '../priceScraper';
import type { TrackedItem } from '../types';

type Props = {
  onAdd: (item: TrackedItem) => void;
  onCancel: () => void;
};

export function AddItemScreen({ onAdd, onCancel }: Props) {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async () => {
    setError(null);
    const trimmed = url.trim();
    if (!isValidUrl(trimmed)) {
      setError('Please enter a valid URL (starting with http/https).');
      return;
    }
    setLoading(true);
    try {
      const result = await checkPrice(trimmed);
      const now = new Date().toISOString();
      onAdd({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        url: trimmed,
        title: result.title,
        currentPrice: result.price,
        originalPrice: result.price,
        currency: result.currency,
        addedAt: now,
        lastCheckedAt: now,
      });
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.wrap}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Text style={styles.heading}>Track a new item</Text>
      <Text style={styles.label}>Product URL</Text>
      <TextInput
        value={url}
        onChangeText={setUrl}
        placeholder="https://..."
        autoCapitalize="none"
        autoCorrect={false}
        keyboardType="url"
        style={styles.input}
        editable={!loading}
      />
      {error && <Text style={styles.error}>{error}</Text>}
      <View style={styles.buttons}>
        <Pressable onPress={onCancel} style={[styles.btn, styles.btnGhost]} disabled={loading}>
          <Text style={styles.btnGhostText}>Cancel</Text>
        </Pressable>
        <Pressable onPress={submit} style={[styles.btn, styles.btnPrimary]} disabled={loading}>
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.btnPrimaryText}>Track</Text>
          )}
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

function isValidUrl(v: string): boolean {
  try {
    const u = new URL(v);
    return u.protocol === 'http:' || u.protocol === 'https:';
  } catch {
    return false;
  }
}

const styles = StyleSheet.create({
  wrap: { flex: 1, padding: 20, backgroundColor: '#f6f6f8' },
  heading: { fontSize: 22, fontWeight: '700', marginBottom: 24, color: '#111' },
  label: { fontSize: 13, fontWeight: '600', color: '#555', marginBottom: 6 },
  input: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#e0e0e5',
  },
  error: { color: '#c0392b', marginTop: 10, fontSize: 13 },
  buttons: { flexDirection: 'row', gap: 10, marginTop: 24 },
  btn: {
    flex: 1,
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnPrimary: { backgroundColor: '#111' },
  btnPrimaryText: { color: '#fff', fontWeight: '600', fontSize: 16 },
  btnGhost: { backgroundColor: '#e6e6ea' },
  btnGhostText: { color: '#111', fontWeight: '600', fontSize: 16 },
});
