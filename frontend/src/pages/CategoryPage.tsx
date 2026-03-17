import { Link, useParams } from "react-router-dom";

import { CategorySidebar } from "../components/navigation/CategorySidebar";
import { ProductCard } from "../components/products/ProductCard";
import { Container } from "../components/ui/Container";
import { QueryState } from "../components/ui/QueryState";
import {
  useCategoriesQuery,
  useProductsByCategoryQuery,
} from "../hooks/useCatalogQueries";

export function CategoryPage() {
  const params = useParams<{ categoryId: string }>();
  const categoryId = Number(params.categoryId);
  const categoriesQuery = useCategoriesQuery();
  const productsQuery = useProductsByCategoryQuery(categoryId);

  const activeCategory = categoriesQuery.data?.find(
    (category) => category.id === categoryId,
  );

  return (
    <div className="pb-10 pt-8 sm:pt-12">
      <Container className="grid gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">
        <CategorySidebar
          categories={categoriesQuery.data ?? []}
          activeCategoryId={categoryId}
          loading={categoriesQuery.isLoading}
          error={categoriesQuery.isError}
        />

        <div className="space-y-8">
          <section className="surface p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-clay">
                  Category view
                </p>
                <h1 className="mt-2 text-3xl font-semibold text-ink">
                  {activeCategory?.name ?? "Category"}
                </h1>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
                  This page is bound to the backend route
                  <span className="font-medium text-ink"> `GET /products/category/{categoryId}`</span>.
                  Sorting and pagination are intentionally omitted because the API
                  does not currently provide them.
                </p>
              </div>

              <Link
                to="/"
                className="rounded-2xl border border-slate-300 px-4 py-3 text-sm font-medium text-slate-700 transition hover:border-ink hover:text-ink"
              >
                Back to home
              </Link>
            </div>
          </section>

          {productsQuery.isLoading ? (
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 3 }).map((_, index) => (
                <div key={index} className="surface h-96 animate-pulse" />
              ))}
            </div>
          ) : productsQuery.isError ? (
            <QueryState
              title="Category failed"
              message="The backend category-product endpoint did not return a usable response. Verify that the category exists and that the API service is running."
            />
          ) : (productsQuery.data?.items.length ?? 0) === 0 ? (
            <QueryState
              title="No products in this category"
              message="The selected category exists, but no products were returned for it."
            />
          ) : (
            <section className="space-y-5">
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-xl font-semibold text-ink">
                  {productsQuery.data?.total ?? 0} product
                  {(productsQuery.data?.total ?? 0) === 1 ? "" : "s"}
                </h2>
              </div>

              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {productsQuery.data?.items.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </section>
          )}
        </div>
      </Container>
    </div>
  );
}
