export interface CartItem {
  product_id: number;
  name: string;
  price: number;
  quantity: number;
  subtotal: number;
  discount: number;
  image_url: string | null;
}

export interface CartResponse {
  items: CartItem[];
  total: number;
  discount: number;
  items_count: number;
}

export interface CartStateResponse {
  cart: Record<string, number>;
}
