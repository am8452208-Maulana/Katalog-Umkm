// src/App.tsx
import MerchantList from './components/MerchantList';
import ProductCounter from './components/ProductCounter';
import { merchants } from './data/merchants';
import ProductsPage from './pages/ProductsPage';
import MerchantList from "./components/MerchantList";
import ProductCounter from "./components/ProductCounter";
import { merchants } from "./data/merchants";
import ProductsPage from "./pages/ProductsPage";
import SimpleFormPreview from "./components/SimpleFormPreview";

function App() {
  return (
    <main className="app-shell">
      <header className="top-bar">
        <div className="top-bar-brand">
          <span className="hero-label">KATALOG LOKAL</span>
          <h1>Mini Katalog UMKM</h1>
          <p>Menampilkan produk pilihan lokal</p>
        </div>
      <header className="app-header">
        <span className="header-eyebrow">Direktori & Katalog Lokal</span>
        <h1>Mini Katalog UMKM</h1>
        <p>Menampilkan produk pilihan lokal dan mitra UMKM terpercaya</p>
      </header>

      <ProductsPage />

      <MerchantList merchants={merchants} />

      <section className="tools-grid">
        <ProductCounter />
        <SimpleFormPreview />
      </section>
    </main>
  );
}

export default App;
