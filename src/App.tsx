
import { useEffect, useState } from 'react';

import MerchantList from './components/MerchantList';
import ProductList from './components/ProductList';
import ProductCounter from './components/ProductCounter';

import { products } from './data/products';
import { API_URL } from './utils/config';

import type { Merchant } from './types/merchant';

import './App.css';

function App() {
  const [merchants, setMerchants] = useState<Merchant[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch(`${API_URL}/merchants`)
      .then((res) => {
        if (!res.ok) {
          throw new Error('Gagal mengambil data merchant');
        }
        return res.json();
      })
      .then((data: Merchant[]) => {
        setMerchants(data);
      })
      .catch((err: Error) => {
        setError(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <main style={{ maxWidth: '1000px', margin: '0 auto', padding: '24px 16px' }}>
      <header>
        <h1>Mini Katalog UMKM</h1>
        <p>Menampilkan {products.length} produk pilihan lokal</p>
      </header>

      <ProductList />

      <h2>Direktori Mitra UMKM</h2>

      {loading ? (
        <p>Memuat data mitra...</p>
      ) : error ? (
        <p>{error}</p>
      ) : (
        <MerchantList merchants={merchants} />
      )}

      <ProductCounter />
    </main>
  );
}

export default App;
