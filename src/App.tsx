// src/App.tsx
import ContactForm from "./components/ContactForm";
import ProductCounter from "./components/ProductCounter";
import UserProfile from "./components/UserProfile";
import MerchantsPage from "./pages/MerchantPage"; // sesuaikan dengan nama file
import ProductsPage from "./pages/ProductsPage";
import SimpleFormPreview from "./components/SimpleFormPreview";

function App() {
  return (
    <main className="app-shell">
      <header className="app-header">
        <span className="header-eyebrow">Direktori & Katalog Lokal</span>
        <h1>Mini Katalog UMKM</h1>
        <p>Menampilkan produk pilihan lokal dan mitra UMKM terpercaya</p>
      </header>

      <ProductsPage />

      <MerchantsPage />

      <ProductCounter />
      <UserProfile />
      <ContactForm />
      <section className="tools-grid">
        <ProductCounter />
        <SimpleFormPreview />
      </section>
    </main>
  );
}

export default App;