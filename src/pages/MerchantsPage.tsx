import { useEffect, useState } from 'react';
import { createMerchant, getMerchants } from '../API/merchants';
import MerchantForm from '../components/MerchantForm';
import MerchantList from '../components/MerchantList';
import type { CreateMerchantInput, Merchant } from '../types/merchant';

type StatusFilter = 'semua' | 'buka' | 'tutup';

const FILTER_OPTIONS: { value: StatusFilter; label: string }[] = [
  { value: 'semua', label: 'Semua' },
  { value: 'buka', label: 'Buka' },
  { value: 'tutup', label: 'Tutup' },
];

export default function MerchantsPage() {
  const [merchants, setMerchants] = useState<Merchant[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('semua');
  const [favoriteIds, setFavoriteIds] = useState<number[]>([]);

  // Tahap 2: ambil data dari server
  useEffect(() => {
    let ignore = false;

    async function loadMerchants() {
      try {
        const data = await getMerchants();
        if (!ignore) {
          setMerchants(data);
          setErrorMessage(null);
        }
      } catch {
        if (!ignore) {
          setErrorMessage(
            'Gagal memuat data mitra. Pastikan server berjalan, lalu muat ulang halaman.'
          );
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    }

    void loadMerchants();

    return () => {
      ignore = true;
    };
  }, []);

  // Tahap 3: daftar tampil dihitung saat render (bukan state kedua)
  const visibleMerchants = merchants.filter((merchant) => {
    if (statusFilter === 'buka') return merchant.is_open;
    if (statusFilter === 'tutup') return !merchant.is_open;
    return true;
  });
  const visibleCount = visibleMerchants.length;

  // Tahap 3: favorit immutable (spread dan filter, tanpa push)
  function toggleFavorite(id: number) {
    setFavoriteIds((current) =>
      current.includes(id)
        ? current.filter((favoriteId) => favoriteId !== id)
        : [...current, id]
    );
  }

  // Tahap 4: judul tab dinamis
  useEffect(() => {
    document.title = `Direktori Mitra (${visibleCount})`;

    return () => {
      document.title = 'Katalog UMKM';
    };
  }, [visibleCount]);

  // Tahap 5: tambah mitra baru (POST), tanpa fetch ulang
  async function handleCreateMerchant(
    input: CreateMerchantInput
  ): Promise<void> {
    const newMerchant = await createMerchant(input);
    setMerchants((current) => [...current, newMerchant]);
  }

  function renderContent() {
    if (isLoading) {
      return <p className="loading-state">Sedang memuat data mitra...</p>;
    }

    if (errorMessage) {
      return (
        <p role="alert" className="error-state">
          {errorMessage}
        </p>
      );
    }

    const isEmptyBecauseOfFilter =
      merchants.length > 0 && visibleCount === 0;

    return (
      <>
        <div className="merchants-toolbar">
          <div className="merchant-filters">
            {FILTER_OPTIONS.map((option) => (
              <button
                key={option.value}
                type="button"
                className={`filter-button ${
                  statusFilter === option.value ? 'filter-active' : ''
                }`}
                aria-pressed={statusFilter === option.value}
                onClick={() => setStatusFilter(option.value)}
              >
                {option.label}
              </button>
            ))}
          </div>

          <p className="favorite-count">♥ Favorit: {favoriteIds.length} mitra</p>
        </div>

        <MerchantList
          merchants={visibleMerchants}
          favoriteIds={favoriteIds}
          onToggleFavorite={toggleFavorite}
          emptyTitle={isEmptyBecauseOfFilter ? 'Tidak Ada Mitra' : undefined}
          emptyMessage={
            isEmptyBecauseOfFilter
              ? `Tidak ada mitra yang berstatus ${statusFilter}.`
              : undefined
          }
        />
      </>
    );
  }

  return (
    <section className="merchants-page">
      <div className="section-heading">
        <div>
          <h2>Direktori Mitra UMKM</h2>
          <p>Pilih mitra favorit atau filter berdasarkan status buka</p>
        </div>
        <span className="count-pill">{visibleCount} mitra</span>
      </div>
      {renderContent()}
      <MerchantForm onSubmit={handleCreateMerchant} />
    </section>
  );
}