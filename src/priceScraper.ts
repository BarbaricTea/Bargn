import type { PriceCheckResult } from './types';

// Placeholder. Real scraping/API lookup will live server-side —
// mobile clients can't reliably scrape retailer pages.
export async function checkPrice(url: string): Promise<PriceCheckResult> {
  await new Promise((r) => setTimeout(r, 400));
  const host = safeHost(url);
  return {
    title: host ? `Item from ${host}` : 'Untracked item',
    price: Math.round((Math.random() * 90 + 10) * 100) / 100,
    currency: 'USD',
  };
}

function safeHost(url: string): string | null {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return null;
  }
}
