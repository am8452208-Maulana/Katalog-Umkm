// src/API/product.ts
import type { Product } from '../types/product';
import fetchJson from './http';

// Fungsi bersih dan terisolasi untuk mengambil daftar produk
export function getProducts(): Promise<Product[]> {
  return fetchJson<Product[]>('/products');
}
export function getProduct(id: number): Promise<Product> {
  return fetchJson<Product>(`/products/${id}`)
}
// src/api/products.ts
import type { CreateProductInput, Product } from '../types/product'
import request from './http'


// Fungsi bersih dan terisolasi untuk mengambil daftar produk
export function getProducts(): Promise<Product[]> {
  return request<Product[]>({
    method :"GET",
    url:"/products",
  })
}

export async function CreateProduct2(
  input: CreateProductInput,
): Promise<Product> {
  return await request<Product>({
    method: "POST",
    url: "/products",
    data: {
      ...input,
      created_at: new Date().toISOString(),
      id: Math.floor(Math.random() * 99999),
    }
  })
}
