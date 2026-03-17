import { Link } from "react-router-dom";

import { Container } from "../components/ui/Container";
import { QueryState } from "../components/ui/QueryState";
import { useCart } from "../features/cart/CartProvider";
import { formatPrice } from "../lib/format";

export function CartPage() {
  const { cartDetails, isCartLoading, isCartUpdating, removeItem, updateItem } =
    useCart();

  if (isCartLoading) {
    return (
      <Container className="py-12">
        <div className="surface h-[28rem] animate-pulse" />
      </Container>
    );
  }

  if (cartDetails.items.length === 0) {
    return (
      <Container className="py-12">
        <QueryState
          title="Your cart is empty"
          message="Add a few products from the catalog and they will appear here. Quantities and totals are resolved through the FastAPI cart endpoints."
          action={
            <Link
              to="/"
              className="rounded-2xl bg-ink px-4 py-3 text-sm font-medium text-white transition hover:bg-clay"
            >
              Browse products
            </Link>
          }
        />
      </Container>
    );
  }

  return (
    <Container className="py-12">
      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <section className="space-y-4">
          <div className="surface p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-clay">
              Cart
            </p>
            <h1 className="mt-2 text-3xl font-semibold text-ink">
              Review your selected products
            </h1>
          </div>

          {cartDetails.items.map((item) => (
            <article
              key={item.product_id}
              className="surface grid gap-5 p-6 sm:grid-cols-[120px_minmax(0,1fr)_auto]"
            >
              <div className="overflow-hidden rounded-3xl bg-sand">
                {item.image_url ? (
                  <img
                    src={item.image_url}
                    alt={item.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full min-h-28 items-center justify-center text-sm text-slate-500">
                    No image
                  </div>
                )}
              </div>

              <div className="space-y-3">
                <h2 className="text-xl font-semibold text-ink">{item.name}</h2>
                <p className="text-sm text-slate-600">
                  Unit price: {formatPrice(item.price)}
                </p>
                <p className="text-sm text-slate-600">
                  Line total: {formatPrice(item.subtotal)}
                </p>
              </div>

              <div className="flex flex-col items-start gap-3 sm:items-end">
                <div className="flex items-center gap-3 rounded-2xl border border-slate-200 px-3 py-2">
                  <button
                    type="button"
                    onClick={() => void updateItem(item.product_id, item.quantity - 1)}
                    disabled={isCartUpdating}
                    className="text-lg text-slate-600 disabled:opacity-50"
                  >
                    -
                  </button>
                  <span className="min-w-6 text-center text-sm font-medium text-ink">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => void updateItem(item.product_id, item.quantity + 1)}
                    disabled={isCartUpdating}
                    className="text-lg text-slate-600 disabled:opacity-50"
                  >
                    +
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => void removeItem(item.product_id)}
                  disabled={isCartUpdating}
                  className="text-sm font-medium text-clay disabled:opacity-50"
                >
                  Remove
                </button>
              </div>
            </article>
          ))}
        </section>

        <aside className="surface h-fit p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-clay">
            Summary
          </p>
          <div className="mt-6 space-y-4 text-sm text-slate-600">
            <div className="flex items-center justify-between">
              <span>Items</span>
              <span>{cartDetails.items_count}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Discount</span>
              <span>{formatPrice(cartDetails.discount)}</span>
            </div>
            <div className="flex items-center justify-between border-t border-slate-200 pt-4 text-base font-semibold text-ink">
              <span>Total</span>
              <span>{formatPrice(cartDetails.total)}</span>
            </div>
          </div>

          <Link
            to="/"
            className="mt-8 inline-flex rounded-2xl bg-ink px-5 py-3 text-sm font-medium text-white transition hover:bg-clay"
          >
            Continue shopping
          </Link>
        </aside>
      </div>
    </Container>
  );
}
