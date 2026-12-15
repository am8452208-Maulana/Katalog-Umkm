import type { Merchant } from '../types/merchant';
import MerchantCard from './MerchantCard';

interface MerchantListProps {
  merchants: Merchant[];
  favoriteIds: number[];
  onToggleFavorite: (id: number) => void;
  emptyTitle?: string;
  emptyMessage?: string;
}

export default function MerchantList({
  merchants,
  favoriteIds,
  onToggleFavorite,
  emptyTitle = 'Belum Ada Mitra',
  emptyMessage = 'Belum ada mitra UMKM yang terdaftar.',
}: MerchantListProps) {
  // Menghitung mitra yang sedang buka (dari daftar yang sedang tampil)
  const openMerchants = merchants.filter(
    (merchant) => merchant.is_open
  ).length;

  // Mengurutkan toko buka terlebih dahulu
  const sortedMerchants = [...merchants].sort(
    (a, b) => Number(b.is_open) - Number(a.is_open)
  );

  // Menampilkan pesan jika tidak ada mitra yang cocok
  if (merchants.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">🏪</div>
        <h3>{emptyTitle}</h3>
        <p>{emptyMessage}</p>
      </div>
    );
  }

  return (
    <section className="merchant-section">
      <div className="merchant-summary">
        <p>
          Menampilkan <strong>{merchants.length}</strong> mitra
          {' '}(<strong>{openMerchants}</strong> sedang buka)
        </p>
      </div>

      <div className="merchant-list">
        {sortedMerchants.map((merchant) => (
          <MerchantCard
            key={merchant.id}
            merchant={merchant}
            isFavorite={favoriteIds.includes(merchant.id)}
            onToggleFavorite={onToggleFavorite}
          />
        ))}
      </div>
    </section>
  );
}