
// Tipe level mitra UMKM
export type MerchantTier = 'reguler' | 'unggulan' | 'verified';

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

// Interface nilai formulir pendaftaran
export interface MerchantFormValues {
  name: string;
  city: string;
  tier: MerchantTier;
  min_order: string;
  promo_text: string;
  agree: boolean;
}
