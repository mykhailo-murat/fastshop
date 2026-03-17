import { NavLink } from "react-router-dom";

import { useCart } from "../../features/cart/CartProvider";
import { Container } from "../ui/Container";

const navItems = [
  { label: "Home", to: "/" },
  { label: "Catalog", to: "/#catalog" },
  { label: "Categories", to: "/#categories" },
];

export function Header() {
  const { cartDetails } = useCart();

  return (
    <header className="sticky top-0 z-30 border-b border-white/60 bg-fog/85 backdrop-blur">
      <Container className="flex items-center justify-between gap-4 py-4">
        <NavLink to="/" className="flex items-center gap-3">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-ink text-sm font-bold uppercase tracking-[0.2em] text-white">
            FS
          </span>
          <div>
            <div className="font-semibold uppercase tracking-[0.16em] text-ink">
              FastShop
            </div>
            <div className="text-xs text-slate-500">Catalog frontend</div>
          </div>
        </NavLink>

        <div className="flex items-center gap-3">
          <nav className="hidden items-center gap-6 md:flex">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.to}
                className="text-sm font-medium text-slate-600 transition hover:text-ink"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <NavLink
            to="/cart"
            className="relative inline-flex h-11 items-center justify-center rounded-2xl border border-slate-200 bg-white px-4 text-sm font-medium text-ink transition hover:border-ink"
          >
            Cart
            <span className="ml-3 inline-flex min-w-7 items-center justify-center rounded-full bg-ink px-2 py-1 text-xs font-semibold text-white">
              {cartDetails.items_count}
            </span>
          </NavLink>
        </div>
      </Container>
    </header>
  );
}
