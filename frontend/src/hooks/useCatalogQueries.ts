import { useQuery } from "@tanstack/react-query";

import {
  getCategories,
  getProduct,
  getProducts,
  getProductsByCategory,
} from "../api/catalog";

export function useCategoriesQuery() {
  return useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
  });
}

export function useProductsQuery() {
  return useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
  });
}

export function useProductQuery(productId: number) {
  return useQuery({
    queryKey: ["product", productId],
    queryFn: () => getProduct(productId),
    enabled: Number.isFinite(productId),
  });
}

export function useProductsByCategoryQuery(categoryId: number) {
  return useQuery({
    queryKey: ["products", "category", categoryId],
    queryFn: () => getProductsByCategory(categoryId),
    enabled: Number.isFinite(categoryId),
  });
}
