import AsyncStorage from '@react-native-async-storage/async-storage';
import type { TrackedItem } from './types';

const KEY = 'bargn.items.v1';

export async function loadItems(): Promise<TrackedItem[]> {
  const raw = await AsyncStorage.getItem(KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as TrackedItem[];
  } catch {
    return [];
  }
}

export async function saveItems(items: TrackedItem[]): Promise<void> {
  await AsyncStorage.setItem(KEY, JSON.stringify(items));
}
