// src/components/ProductList.tsx
import type { Product } from "../types/product";
import ProductCard from "./productcard";

function ProductList({ products }: { products: Product[] }) {
  return (
    <div className="product-list">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export default ProductList;