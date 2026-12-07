
import { merchants } from './data/merchants';
import { products } from './data/products';
import MerchantList from './components/MerchantList';
import ProductList from './components/ProductList';
import ProductCounter from './components/ProductCounter';
import UserProfile from './components/UserProfile';
import ContactForm from './components/ContactForm';
import TodoList from './components/TodoList';

import './App.css';

function App() {
  return (
    <main className="app-container">

      <ProductCounter />
      <UserProfile />
      <ContactForm />
      <TodoList />

      {/* BAGIAN HEADER */}
      <header className="hero-section">
        <div className="hero-content">
          <span className="hero-label">
            PLATFORM DIREKTORI UMKM
          </span>

          <h1>
            Direktori Mitra <span>UMKM</span>
          </h1>

          <p>
            Temukan berbagai toko dan mitra UMKM terbaik.
            Lihat informasi toko, status operasional, rating,
            serta promo menarik dari setiap mitra.
          </p>

          <div className="hero-info">
            <span>🏪 Mitra Terpercaya</span>
            <span>⭐ Rating Pelanggan</span>
            <span>🎁 Promo Menarik</span>
          </div>
        </div>
      </header>

      {/* BAGIAN DAFTAR MITRA */}
      <section className="directory-section">
        <div className="section-heading">
          <div>
            <span className="section-label">
              JELAJAHI TOKO
            </span>

            <h2>Daftar Mitra UMKM</h2>

            <p>
              Pilih mitra UMKM dan temukan produk favoritmu.
            </p>
          </div>
        </div>

        <MerchantList merchants={merchants} />
      </section>

      {/* BAGIAN DAFTAR PRODUK */}
      <section className="directory-section">
        <div className="section-heading">
          <div>
            <span className="section-label">
              KATALOG PRODUK
            </span>

            <h2>Daftar Produk UMKM</h2>

            <p>
              Temukan berbagai produk unggulan dari mitra UMKM.
            </p>
          </div>
        </div>

        <ProductList products={products} />
      </section>

      {/* BAGIAN FOOTER */}
      <footer className="footer">
        <p>
          © 2026 Direktori Mitra UMKM.
          Mendukung UMKM Indonesia.
        </p>
      </footer>

    </main>
  );
}

export default App;
