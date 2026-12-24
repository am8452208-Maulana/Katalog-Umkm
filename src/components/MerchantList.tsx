import type { Merchant } from '../types/merchant';
import MerchantCard from './MerchantCard';

interface MerchantListProps {
  merchants: Merchant[];
}

export default function MerchantList({ merchants }: MerchantListProps) {
  // Menghitung mitra yang sedang buka
  const openMerchants = merchants.filter(
    (merchant) => merchant.is_open
  ).length;

  // Mengurutkan toko buka terlebih dahulu
  const sortedMerchants = [...merchants].sort(
    (a, b) => Number(b.is_open) - Number(a.is_open)
  );

  // Menampilkan pesan jika belum ada mitra
  if (merchants.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">🏪</div>
        <h3>Belum Ada Mitra</h3>
        <p>Belum ada mitra UMKM yang terdaftar.</p>
      </div>
    );
  }

  return (
    <section className="merchant-section">
      <div className="section-heading">
        <div>
          <h2>Mitra UMKM Pilihan</h2>
          <p className="merchant-summary">
            Menampilkan <strong>{merchants.length}</strong> mitra
            {' '}(<strong>{openMerchants}</strong> sedang buka)
          </p>
        </div>
        <span className="count-pill">{openMerchants} toko buka</span>
      </div>

      <div className="merchant-list">
        {sortedMerchants.map((merchant) => (
          <MerchantCard
            key={merchant.id}
            merchant={merchant}
          />
        ))}
      </div>
    </section>
  );
}