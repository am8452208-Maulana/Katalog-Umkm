// src/App.tsx
import MerchantList from './components/MerchantList';
import ProductCounter from './components/ProductCounter';
import { merchants } from './data/merchants';
import ProductsPage from './pages/ProductsPage';

function App() {
  return (
    <main className="app-shell">
      <header className="top-bar">
        <div className="top-bar-brand">
          <span className="hero-label">KATALOG LOKAL</span>
          <h1>Mini Katalog UMKM</h1>
          <p>Menampilkan produk pilihan lokal</p>
        </div>
      </header>

      <ProductsPage />

      <MerchantList merchants={merchants} />

      <ProductCounter />
    </main>
  );
}

export default App;
