export type TrackedItem = {
  id: string;
  url: string;
  title: string;
  currentPrice: number | null;
  originalPrice: number | null;
  currency: string;
  addedAt: string;
  lastCheckedAt: string | null;
};

export type PriceCheckResult = {
  title: string;
  price: number | null;
  currency: string;
};
