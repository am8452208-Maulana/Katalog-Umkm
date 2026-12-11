
import { useEffect, useState } from 'react';
import type { Product } from '../types/product';
import ProductCard from './productcard';
import { API_URL } from '../utils/config';

function ProductList() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let ignore = false;

    async function getProducts() {
      try {
        const response = await fetch(`${API_URL}/products`);

        if (!response.ok) {
          throw new Error('Gagal mengambil data produk');
        }

        const data: Product[] = await response.json();

        if (!ignore) {
          setProducts(data);
          setError('');
        }
      } catch (err) {
        if (!ignore) {
          setError('Gagal memuat data produk');
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    getProducts();

    return () => {
      ignore = true;
    };
  }, []);

  if (loading) {
    return <p>Memuat produk...</p>;
  }

  if (error) {
    return <p className="empty-message">{error}</p>;
  }

  if (products.length === 0) {
    return (
      <p className="empty-message">
        Belum ada produk untuk ditampilkan.
      </p>
    );
  }

  return (
    <section>
      <h2>Katalog Produk UMKM</h2>

      <div className="product-list">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>
    </section>
  );
}

export default ProductList;
