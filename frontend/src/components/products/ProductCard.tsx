import { Link } from "react-router-dom";

import { useCart } from "../../features/cart/CartProvider";
import { formatDate, formatPrice } from "../../lib/format";
import type { Product } from "../../types/catalog";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem, isCartUpdating } = useCart();

  return (
    <article className="surface group flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[4/3] overflow-hidden bg-sand">
        {product.image_url ? (
          <img
            src={product.image_url}
            alt={product.name}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-gradient-to-br from-sand to-white text-sm text-slate-500">
            No image
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex items-center justify-between gap-4 text-xs uppercase tracking-[0.2em] text-slate-500">
          <span>{product.category.name}</span>
          <span>{formatDate(product.created_at)}</span>
        </div>

        <h3 className="text-lg font-semibold leading-tight text-ink">
          <Link to={`/product/${product.id}`} className="transition hover:text-clay">
            {product.name}
          </Link>
        </h3>

        <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">
          {product.description ?? "No product description is currently available."}
        </p>

        <div className="mt-5 flex items-end justify-between gap-4">
          <div>
            <p className="text-xl font-semibold text-ink">
              {formatPrice(product.price)}
            </p>
            <p className="text-xs text-slate-500">
              {product.stock ? `${product.stock} in stock` : "Stock not specified"}
            </p>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => void addItem(product.id)}
              disabled={isCartUpdating}
              className="rounded-2xl border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-ink hover:text-ink disabled:cursor-not-allowed disabled:opacity-60"
            >
              Add to cart
            </button>
            <Link
              to={`/product/${product.id}`}
              className="rounded-2xl bg-ink px-4 py-2 text-sm font-medium text-white transition hover:bg-clay"
            >
              View
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
