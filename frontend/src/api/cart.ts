import { apiRequest } from "./client";
import type { CartResponse, CartStateResponse } from "../types/cart";

export type CartPayload = Record<string, number>;

export function addToCart(
  cart: CartPayload,
  productId: number,
  quantity: number,
): Promise<CartStateResponse> {
  return apiRequest<CartStateResponse>("/cart/add", {
    method: "POST",
    body: {
      product_id: productId,
      quantity,
      cart,
    },
  });
}

export function updateCartItem(
  cart: CartPayload,
  productId: number,
  quantity: number,
): Promise<CartStateResponse> {
  return apiRequest<CartStateResponse>("/cart/update", {
    method: "PUT",
    body: {
      product_id: productId,
      quantity,
      cart,
    },
  });
}

export function removeCartItem(
  cart: CartPayload,
  productId: number,
): Promise<CartStateResponse> {
  return apiRequest<CartStateResponse>(`/cart/remove/${productId}`, {
    method: "DELETE",
    body: {
      cart,
    },
  });
}

export function getCartDetails(cart: CartPayload): Promise<CartResponse> {
  return apiRequest<CartResponse>("/cart/details", {
    method: "POST",
    body: {
      cart,
    },
  });
}
