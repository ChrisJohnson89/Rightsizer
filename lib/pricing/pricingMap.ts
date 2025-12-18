export type PricingKey =
  | "ap-northeast-1"
  | "c7g.large"
  | "c7g.xlarge"
  | "m7g.large"
  | "m7g.xlarge";

export const pricingMap: Record<PricingKey, number> = {
  "ap-northeast-1": 0, // TODO: Replace with real regional pricing lookup.
  "c7g.large": 0,
  "c7g.xlarge": 0,
  "m7g.large": 0,
  "m7g.xlarge": 0
};

// Placeholder helper for future lookup logic.
export function getPlaceholderPrice(key: PricingKey): number {
  // TODO: Implement real pricing retrieval logic.
  return pricingMap[key];
}
