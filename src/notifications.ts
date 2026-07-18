import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import type { TrackedItem } from './types';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export async function requestPermissions(): Promise<boolean> {
  const { status: existing } = await Notifications.getPermissionsAsync();
  if (existing === 'granted') return true;
  const { status } = await Notifications.requestPermissionsAsync();
  return status === 'granted';
}

export async function notifySale(item: TrackedItem, newPrice: number): Promise<void> {
  if (Platform.OS === 'web') return;
  await Notifications.scheduleNotificationAsync({
    content: {
      title: `${item.title} is on sale`,
      body: `Now ${newPrice} ${item.currency} (was ${item.originalPrice} ${item.currency})`,
      data: { itemId: item.id, url: item.url },
    },
    trigger: null,
  });
}
