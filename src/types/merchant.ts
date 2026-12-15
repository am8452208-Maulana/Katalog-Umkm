// Tipe level mitra UMKM
export type MerchantTier = 'reguler' | 'unggulan' | 'verified';

export const MERCHANT_TIERS: readonly MerchantTier[] = [
  'reguler',
  'unggulan',
  'verified',
];

// Type guard: memastikan string dari form adalah tier yang valid (tanpa `any`/`as`)
export function isMerchantTier(value: string): value is MerchantTier {
  return MERCHANT_TIERS.some((tier) => tier === value);
}

// Interface data mitra UMKM
export interface Merchant {
  id: number;
  name: string;
  city: string;
  tier: MerchantTier;
  rating: number;
  is_open: boolean;
  min_order: number;
  promo_text?: string;
}

// Input pembuatan mitra baru (ditulis eksplisit, tanpa Omit)
export interface CreateMerchantInput {
  name: string;
  city: string;
  tier: MerchantTier;
  min_order: number;
  promo_text?: string;
  is_open: boolean;
  rating: number;
}