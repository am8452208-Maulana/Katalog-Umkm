// src/App.tsx
import MerchantsPage from "./pages/MerchantsPage";
import ProductCounter from "./components/ProductCounter";
import ProductsPage from "./pages/ProductsPage";
import SimpleFormPreview from "./components/SimpleFormPreview";

function App() {
  return (
    <main className="app-shell">
      <header className="app-header">
        <span className="header-eyebrow">Direktori & Katalog Lokal</span>
        <h1>Mini Katalog UMKM</h1>
        <p>Menampilkan produk pilihan lokal</p>
      </header>

      <ProductsPage />

      <MerchantsPage />

      <section className="tools-grid">
        <ProductCounter />
        <SimpleFormPreview />
      </section>
    </main>
  );
}

export default App;