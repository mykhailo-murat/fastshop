import { apiRequest } from "./client";
import type { Category, Product, ProductListResponse } from "../types/catalog";

export function getCategories(): Promise<Category[]> {
  return apiRequest<Category[]>("/api/categories/");
}

export function getProducts(): Promise<ProductListResponse> {
  return apiRequest<ProductListResponse>("/products/");
}

export function getProduct(productId: number): Promise<Product> {
  return apiRequest<Product>(`/products/${productId}`);
}

export function getProductsByCategory(
  categoryId: number,
): Promise<ProductListResponse> {
  return apiRequest<ProductListResponse>(`/products/category/${categoryId}`);
}
