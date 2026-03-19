import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type PropsWithChildren,
} from "react";

import {
  addToCart,
  getCartDetails,
  removeCartItem,
  updateCartItem,
  type CartPayload,
} from "../../api/cart";
import type { CartResponse } from "../../types/cart";

const CART_STORAGE_KEY = "fastshop-cart";

const emptyCartResponse: CartResponse = {
  items: [],
  total: 0,
  discount: 0,
  items_count: 0,
};

interface CartContextValue {
  cart: CartPayload;
  itemsCount: number;
  cartDetails: CartResponse;
  isCartLoading: boolean;
  isCartUpdating: boolean;
  addItem: (productId: number, quantity?: number) => Promise<void>;
  updateItem: (productId: number, quantity: number) => Promise<void>;
  removeItem: (productId: number) => Promise<void>;
}

const CartContext = createContext<CartContextValue | null>(null);

function loadCart(): CartPayload {
  if (typeof window === "undefined") {
    return {};
  }

  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) {
      return {};
    }

    return JSON.parse(raw) as CartPayload;
  } catch {
    return {};
  }
}

export function CartProvider({ children }: PropsWithChildren) {
  const [cart, setCart] = useState<CartPayload>(() => loadCart());
  const [cartDetails, setCartDetails] = useState<CartResponse>(emptyCartResponse);
  const [isCartLoading, setIsCartLoading] = useState(true);
  const [isCartUpdating, setIsCartUpdating] = useState(false);

  useEffect(() => {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    let cancelled = false;

    async function syncCartDetails() {
      if (Object.keys(cart).length === 0) {
        setCartDetails(emptyCartResponse);
        setIsCartLoading(false);
        return;
      }

      setIsCartLoading(true);

      try {
        const details = await getCartDetails(cart);
        if (!cancelled) {
          setCartDetails(details);
        }
      } catch {
        if (!cancelled) {
          setCartDetails(emptyCartResponse);
        }
      } finally {
        if (!cancelled) {
          setIsCartLoading(false);
        }
      }
    }

    void syncCartDetails();

    return () => {
      cancelled = true;
    };
  }, [cart]);

  async function addItem(productId: number, quantity = 1) {
    setIsCartUpdating(true);
    try {
      const response = await addToCart(cart, productId, quantity);
      setCart(response.cart);
    } finally {
      setIsCartUpdating(false);
    }
  }

  async function updateItem(productId: number, quantity: number) {
    if (quantity <= 0) {
      await removeItem(productId);
      return;
    }

    setIsCartUpdating(true);
    try {
      const response = await updateCartItem(cart, productId, quantity);
      setCart(response.cart);
    } finally {
      setIsCartUpdating(false);
    }
  }

  async function removeItem(productId: number) {
    setIsCartUpdating(true);
    try {
      const response = await removeCartItem(cart, productId);
      setCart(response.cart);
    } finally {
      setIsCartUpdating(false);
    }
  }

  const value = useMemo<CartContextValue>(
    () => ({
      cart,
      itemsCount: Object.values(cart).reduce(
        (total, quantity) => total + quantity,
        0,
      ),
      cartDetails,
      isCartLoading,
      isCartUpdating,
      addItem,
      updateItem,
      removeItem,
    }),
    [cart, cartDetails, isCartLoading, isCartUpdating],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }

  return context;
}
