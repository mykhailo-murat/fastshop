import { NavLink } from "react-router-dom";

import { cn } from "../../lib/cn";
import type { Category } from "../../types/catalog";
import { QueryState } from "../ui/QueryState";

interface CategorySidebarProps {
  categories: Category[];
  activeCategoryId?: number;
  loading?: boolean;
  error?: boolean;
}

export function CategorySidebar({
  categories,
  activeCategoryId,
  loading = false,
  error = false,
}: CategorySidebarProps) {
  if (loading) {
    return (
      <aside className="surface p-6">
        <div className="space-y-3">
          <div className="h-4 w-24 animate-pulse rounded bg-slate-200" />
          <div className="h-11 animate-pulse rounded-2xl bg-slate-100" />
          <div className="h-11 animate-pulse rounded-2xl bg-slate-100" />
          <div className="h-11 animate-pulse rounded-2xl bg-slate-100" />
        </div>
      </aside>
    );
  }

  if (error) {
    return (
      <QueryState
        title="Categories unavailable"
        message="The backend category endpoint is not responding, so navigation is temporarily limited."
      />
    );
  }

  return (
    <aside className="surface h-fit p-6">
      <div className="mb-5">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-clay">
          Categories
        </p>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Navigate the catalog using the categories exposed by the backend.
        </p>
      </div>

      <div className="flex gap-3 overflow-x-auto md:flex-col">
        {categories.map((category) => (
          <NavLink
            key={category.id}
            to={`/category/${category.id}`}
            className={cn(
              "min-w-max rounded-2xl border px-4 py-3 text-sm font-medium transition",
              activeCategoryId === category.id
                ? "border-ink bg-ink text-white"
                : "border-slate-200 bg-white text-slate-700 hover:border-clay hover:text-ink",
            )}
          >
            {category.name}
          </NavLink>
        ))}
      </div>
    </aside>
  );
}
