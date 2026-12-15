// src/components/ProductCard.tsx
import type { Product } from "../types/product";
import { formatRupiah } from "../utils/format";
interface ProductCardProps {
    product: Product  
}

function ProductCard({ product }: ProductCardProps) {
 // TODO 1: Tentukan apakah produk kehabisa stok (true jika stok === 0)
 const isOutofStock = product.stock === 0

 return (
    <article className="product-card">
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
            <span className="product-sku">Kode SKU: {product.sku}</span>
        </div>
    </article>
 )
}
export default ProductCard

