
import { useState } from 'react';
import MerchantForm from './components/MerchantForm';
import MerchantList from './components/MerchantList';
import { merchants as initialMerchants } from './data/merchants';
import type { Merchant } from './types/merchant';

function App() {
  const [merchants, setMerchants] =
    useState<Merchant[]>(initialMerchants);

  // Menambahkan mitra baru secara immutable
  const handleAddMerchant = (
    newMerchant: Omit<Merchant, 'id'>
  ) => {
    const merchantWithId: Merchant = {
      ...newMerchant,
      id: Date.now(),
    };

    setMerchants((prev) => [...prev, merchantWithId]);
  };

  const openMerchants = merchants.filter(
    (merchant) => merchant.is_open
  ).length;

  return (
    <main className="app-container">
      <header className="hero-section">
        <h1>Direktori Mitra UMKM</h1>
        <p>
          Temukan dan daftarkan mitra UMKM terbaik.
        </p>
      </header>

      <MerchantForm onSubmitMerchant={handleAddMerchant} />

      <section className="directory-section">
        <h2>Daftar Mitra UMKM</h2>

        <p className="merchant-summary">
          Menampilkan {merchants.length} mitra
          ({openMerchants} sedang buka)
        </p>

        <MerchantList merchants={merchants} />
      </section>
    </main>
  );
}

export default App;
