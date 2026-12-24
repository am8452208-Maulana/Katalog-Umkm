// src/components/productcard.tsx
import type { Product } from '../types/product';
import { formatRupiah } from '../utils/format';
import { Link } from 'react-router-dom'
interface ProductCardProps {
  product: Product;
}

function ProductCard({ product }: ProductCardProps) {
  // TODO 1: Tentukan apakah produk kehabisa stok (true jika stok === 0)
  const isOutOfStock = product.stock === 0;

  return (
    <article className="product-card">
      <div className="product-card-top">
        <h3>
          <Link to={`/products/${product.id}`} style={{ textDecoration: 'none', color: '#2b6cb0' }}>
            {product.name}
          </Link>
        </h3>

        {/* Tampilkan badge draft HANYA status produk bernilai 'draft' */}
        {product.status === 'draft' && <span className="badge">Draft</span>}
      </div>

      <p className="product-desc">{product.description}</p>

      <p className="product-price">
        <strong>{formatRupiah(product.price)}</strong>
      </p>

      {/* TODO 2: Gunakan ternary operator: jika isOutOfStock bernilai true,
          tampilkan teks 'Stok habis', selain itu tampilkan `Stok: ${product.stock}` */}
      <p className={`product-stock ${isOutOfStock ? 'stock-warning' : ''}`}>
        {isOutOfStock ? 'Stok habis' : `Stok: ${product.stock}`}
      </p>

      <div className="product-meta">
        <span>UMKM: {product.merchant_name}</span>
        <span className="product-sku">Kode SKU: {product.sku}</span>
      </div>
        <div className="product-card-top">
            <h3>{product.name}</h3>

            {/* Tampilkan badge draft HANYA status produk bernilai 'draft' */}
            {product.status === 'draft' && <span className="badge">Draft</span>}
        </div>

        <p className="product-desc">{product.description}</p>

        <p className="product-price">
            <strong>{formatRupiah(product.price)}</strong>
        </p>

        {/* TODO 2: Gunakan ternary operator: jika isOutofStock bernilai true,
            tampilkan teks 'Stok habis', selain itu tampilkan `Stok: ${product.stock}` */}
        <p className={`product-stock ${isOutofStock ? "stock-warning" : ""}`}>
            {isOutofStock ? "Stok habis" : `Stok: ${product.stock}`}
        </p>

        <div className="product-meta">
            <span>UMKM: {product.merchant_name}</span>
            <span className="product-sku">SKU: {product.sku}</span>
        </div>
    </article>
  );
}

export default ProductCard;
