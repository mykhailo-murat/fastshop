import { NavLink } from "react-router-dom";

import { Container } from "../ui/Container";

const navItems = [
  { label: "Home", to: "/" },
  { label: "Catalog", to: "/#catalog" },
  { label: "Categories", to: "/#categories" },
];

export function Header() {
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
      </Container>
    </header>
  );
}
