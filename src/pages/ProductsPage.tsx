// src/pages/ProductsPage.tsx
import { useEffect, useState } from 'react';
import { getProducts } from '../API/product';
import ProductList from '../components/ProductList';
import type { Product } from '../types/product';
import { useEffect, useState } from "react";
import { CreateProduct2, getProducts } from "../API/product";
import ProductList from "../components/ProductList";
import ProductForm from "../components/ProductForm";
import type { CreateProductInput, Product } from "../types/product";

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;

    async function loadData() {
      try {
        const data = await getProducts();

        if (!ignore) {
          setProducts(data);
        }
      } catch (error) {
        if (!ignore) {
          setErrorMessage(
            error instanceof Error
              ? error.message
              : 'Terjadi kesalahan jaringan',
          );
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    }

    void loadData();

    return () => {
      ignore = true;
    };
  }, []);

  if (isLoading) {
    return (
      <p className="loading-state">Sedang memuat data katalog UMKM...</p>
    );
  }
  async function handleCreateProduct(input: CreateProductInput) {
    // Kirim ke server, lalu tambahkan ke daftar tanpa reload
    const newProduct = await CreateProduct2(input);
    setProducts((currentProducts) => [...currentProducts, newProduct]);
  }

  if (isLoading)
    return <p className="loading-state">Sedang memuat data katalog UMKM...</p>;

  if (errorMessage !== null) {
    return (
      <p role="alert" className="error-state">
        Gagal memuat produk: {errorMessage}
      </p>
    );
  }

  return (
    <section className="products-section">
      <div className="section-bar">
        <div>
          <h2>Daftar Produk UMKM</h2>
          <p className="products-summary">
            Menampilkan <strong>{products.length}</strong> produk dari server
          </p>
        </div>
        <span className="count-pill">{products.length} produk</span>
      </div>

      <ProductList products={products} />
      <ProductForm onSubmit={handleCreateProduct} />

      <div className="products-catalog">
        <div className="section-heading">
          <div>
            <h2>Katalog Produk UMKM</h2>
            <p>Daftar produk terbaru yang tersedia dari server</p>
          </div>
          <span className="count-pill">{products.length} produk</span>
        </div>
        <ProductList products={products} />
      </div>
    </section>
  );
}
