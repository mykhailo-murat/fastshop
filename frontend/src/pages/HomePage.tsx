import { Link } from "react-router-dom";

import { CategorySidebar } from "../components/navigation/CategorySidebar";
import { ProductCard } from "../components/products/ProductCard";
import { Container } from "../components/ui/Container";
import { QueryState } from "../components/ui/QueryState";
import { useCategoriesQuery, useProductsQuery } from "../hooks/useCatalogQueries";

export function HomePage() {
  const categoriesQuery = useCategoriesQuery();
  const productsQuery = useProductsQuery();

  const products = productsQuery.data?.items ?? [];
  const featuredProducts = [...products]
    .sort((left, right) => right.created_at.localeCompare(left.created_at))
    .slice(0, 6);

  return (
    <div className="pb-10 pt-8 sm:pt-12">
      <Container className="grid gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">
        <CategorySidebar
          categories={categoriesQuery.data ?? []}
          loading={categoriesQuery.isLoading}
          error={categoriesQuery.isError}
        />

        <div className="space-y-8">
          <section className="surface overflow-hidden p-8 sm:p-10">
            <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
              <div className="space-y-6">
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-clay">
                  Backend-driven storefront
                </p>
                <div className="space-y-4">
                  <h1 className="max-w-3xl text-4xl font-semibold leading-tight text-ink sm:text-5xl">
                    A clean React storefront built around the current FastShop API.
                  </h1>
                  <p className="max-w-2xl text-base leading-7 text-slate-600">
                    The UI is grounded in the existing product and category endpoints:
                    browse the catalog, jump between categories, and open product
                    details without inventing unsupported backend behavior.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <a
                    href="#catalog"
                    className="rounded-2xl bg-ink px-5 py-3 text-sm font-medium text-white transition hover:bg-clay"
                  >
                    Browse products
                  </a>
                  <a
                    href="#categories"
                    className="rounded-2xl border border-slate-300 px-5 py-3 text-sm font-medium text-slate-700 transition hover:border-ink hover:text-ink"
                  >
                    Explore categories
                  </a>
                </div>
              </div>

              <div className="rounded-[2rem] bg-gradient-to-br from-sand via-white to-fog p-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl bg-white p-5">
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                      Categories
                    </p>
                    <p className="mt-2 text-3xl font-semibold text-ink">
                      {categoriesQuery.data?.length ?? 0}
                    </p>
                  </div>
                  <div className="rounded-3xl bg-white p-5">
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                      Products
                    </p>
                    <p className="mt-2 text-3xl font-semibold text-ink">
                      {productsQuery.data?.total ?? 0}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section id="catalog" className="space-y-5">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-clay">
                  Featured products
                </p>
                <h2 className="mt-2 text-2xl font-semibold text-ink">
                  Latest items from the current catalog
                </h2>
              </div>
            </div>

            {productsQuery.isLoading ? (
              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {Array.from({ length: 6 }).map((_, index) => (
                  <div key={index} className="surface h-96 animate-pulse" />
                ))}
              </div>
            ) : productsQuery.isError ? (
              <QueryState
                title="Products unavailable"
                message="The product listing endpoint could not be loaded. Check the backend service and try again."
              />
            ) : featuredProducts.length === 0 ? (
              <QueryState
                title="No products yet"
                message="The backend returned an empty catalog. Seed the database or add products to populate the storefront."
              />
            ) : (
              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {featuredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </section>

          <section id="categories" className="surface p-8">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-clay">
                  Category navigation
                </p>
                <h2 className="mt-2 text-2xl font-semibold text-ink">
                  Shop by the categories exposed by the backend
                </h2>
              </div>
              <p className="max-w-2xl text-sm leading-6 text-slate-600">
                The current API exposes categories as a flat list, so navigation is
                direct and simple. Each category page uses the backend category-product
                endpoint rather than local fake filtering.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {(categoriesQuery.data ?? []).map((category) => (
                <Link
                  key={category.id}
                  to={`/category/${category.id}`}
                  className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 transition hover:border-ink hover:text-ink"
                >
                  {category.name}
                </Link>
              ))}
            </div>
          </section>
        </div>
      </Container>
    </div>
  );
}
