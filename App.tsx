import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { Modal, StyleSheet, View } from 'react-native';
import { AddItemScreen } from './src/screens/AddItemScreen';
import { ItemListScreen } from './src/screens/ItemListScreen';
import { requestPermissions } from './src/notifications';
import { loadItems, saveItems } from './src/storage';
import type { TrackedItem } from './src/types';

export default function App() {
  const [items, setItems] = useState<TrackedItem[]>([]);
  const [addOpen, setAddOpen] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    (async () => {
      const stored = await loadItems();
      setItems(stored);
      setReady(true);
      requestPermissions();
    })();
  }, []);

  useEffect(() => {
    if (ready) saveItems(items);
  }, [items, ready]);

  const addItem = (item: TrackedItem) => {
    setItems((prev) => [item, ...prev]);
    setAddOpen(false);
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  return (
    <View style={styles.root}>
      <ItemListScreen
        items={items}
        onAddPress={() => setAddOpen(true)}
        onRemove={removeItem}
      />
      <Modal
        visible={addOpen}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setAddOpen(false)}
      >
        <AddItemScreen onAdd={addItem} onCancel={() => setAddOpen(false)} />
      </Modal>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
});
