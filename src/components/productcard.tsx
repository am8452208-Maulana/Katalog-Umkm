
import { useState } from 'react'
import type { Product, UpdateProductInput } from '../types/product'
import { formatRupiah } from '../utils/format'
import ProductEditForm from './ProductEditForm'

interface ProductCardProps {
  product: Product
  onDelete: (id: number) => Promise<void>
  onSave: (id: number, input: UpdateProductInput) => Promise<void>
}

function ProductCard({ product, onDelete, onSave }: ProductCardProps) {
  const [isEditing, setIsEditing] = useState<boolean>(false)

  const isOutOfStock = product.stock === 0

  async function handleDeleteClick() {
    const isConfirmed = window.confirm(
      `Apakah Anda yakin ingin menghapus "${product.name}"?`
    )

    if (isConfirmed) {
      await onDelete(product.id)
    }
  }

  if (isEditing) {
    return (
      <article className="product-card">
        <h3>{product.name}</h3>

        <ProductEditForm
          product={product}
          onCancel={() => setIsEditing(false)}
          onSave={async (input) => {
            await onSave(product.id, input)
            setIsEditing(false)
          }}
        />
      </article>
    )
  }

  return (
    <article className="product-card">
      <h3>{product.name}</h3>

      {product.status === 'draft' && (
        <span className="badge">Draft</span>
      )}

      <p>{product.description}</p>

      <p>
        <strong>{formatRupiah(product.price)}</strong>
      </p>

      <p className={isOutOfStock ? 'stock-warning' : ''}>
        {isOutOfStock ? 'Stok habis' : `Stok: ${product.stock}`}
      </p>

      <p>
        <small>UMKM: {product.merchant_name}</small>
      </p>

      <p className="product-sku">
        <small>Kode SKU: {product.sku}</small>
      </p>

      <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
        <button
          type="button"
          onClick={() => setIsEditing(true)}
        >
          Edit
        </button>

        <button
          type="button"
          onClick={handleDeleteClick}
        >
          Hapus
        </button>
      </div>
    </article>
  )
}

export default ProductCard
