import { Link, useParams } from "react-router-dom";

import { Container } from "../components/ui/Container";
import { QueryState } from "../components/ui/QueryState";
import { useCart } from "../features/cart/CartProvider";
import { useProductQuery } from "../hooks/useCatalogQueries";
import { formatDate, formatPrice } from "../lib/format";

export function ProductPage() {
  const params = useParams<{ productId: string }>();
  const productId = Number(params.productId);
  const productQuery = useProductQuery(productId);
  const { addItem, isCartUpdating } = useCart();

  if (productQuery.isLoading) {
    return (
      <Container className="py-12">
        <div className="surface h-[32rem] animate-pulse" />
      </Container>
    );
  }

  if (productQuery.isError || !productQuery.data) {
    return (
      <Container className="py-12">
        <QueryState
          title="Product unavailable"
          message="The product endpoint did not return usable data for this item."
          action={
            <Link
              to="/"
              className="rounded-2xl bg-ink px-4 py-3 text-sm font-medium text-white transition hover:bg-clay"
            >
              Return home
            </Link>
          }
        />
      </Container>
    );
  }

  const product = productQuery.data;

  return (
    <Container className="py-12">
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="surface overflow-hidden">
          <div className="aspect-[4/3] bg-sand">
            {product.image_url ? (
              <img
                src={product.image_url}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-sm text-slate-500">
                No image available
              </div>
            )}
          </div>
        </section>

        <section className="surface p-8">
          <div className="space-y-5">
            <div className="flex flex-wrap gap-3 text-xs uppercase tracking-[0.2em] text-slate-500">
              <Link
                to={`/category/${product.category.id}`}
                className="rounded-full bg-sand px-3 py-1 text-ink"
              >
                {product.category.name}
              </Link>
              <span className="rounded-full bg-slate-100 px-3 py-1">
                Added {formatDate(product.created_at)}
              </span>
            </div>

            <div>
              <h1 className="text-3xl font-semibold leading-tight text-ink sm:text-4xl">
                {product.name}
              </h1>
              <p className="mt-4 text-base leading-7 text-slate-600">
                {product.description ?? "No product description is currently available."}
              </p>
            </div>

            <div className="rounded-3xl bg-fog p-6">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                    Price
                  </p>
                  <p className="mt-2 text-3xl font-semibold text-ink">
                    {formatPrice(product.price)}
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                    Stock
                  </p>
                  <p className="mt-2 text-3xl font-semibold text-ink">
                    {product.stock ?? "N/A"}
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                    Product id
                  </p>
                  <p className="mt-2 text-lg font-medium text-ink">#{product.id}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                    Category slug
                  </p>
                  <p className="mt-2 text-lg font-medium text-ink">
                    {product.category.slug}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => void addItem(product.id)}
                disabled={isCartUpdating}
                className="rounded-2xl border border-slate-300 px-5 py-3 text-sm font-medium text-slate-700 transition hover:border-ink hover:text-ink disabled:cursor-not-allowed disabled:opacity-60"
              >
                Add to cart
              </button>
              <Link
                to={`/category/${product.category.id}`}
                className="rounded-2xl bg-ink px-5 py-3 text-sm font-medium text-white transition hover:bg-clay"
              >
                Browse category
              </Link>
              <Link
                to="/"
                className="rounded-2xl border border-slate-300 px-5 py-3 text-sm font-medium text-slate-700 transition hover:border-ink hover:text-ink"
              >
                Back to home
              </Link>
            </div>
          </div>
        </section>
      </div>
    </Container>
  );
}
