import { Container } from "../ui/Container";

const footerSections = [
  {
    title: "Project",
    items: ["React frontend", "FastAPI backend", "Typed API integration"],
  },
  {
    title: "Catalog",
    items: ["Products", "Categories", "Responsive browsing"],
  },
  {
    title: "Notes",
    items: ["No auth yet", "No pagination API", "Cart API not integrated"],
  },
];

export function Footer() {
  return (
    <footer className="mt-20 border-t border-slate-200/80 py-12">
      <Container className="grid gap-10 md:grid-cols-[1.2fr_repeat(3,1fr)]">
        <div className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-clay">
            FastShop
          </p>
          <p className="max-w-sm text-sm leading-6 text-slate-600">
            A minimal storefront shell built against the current backend contracts,
            with room to grow as filtering, cart persistence, and richer catalog
            features land.
          </p>
        </div>

        {footerSections.map((section) => (
          <div key={section.title} className="space-y-4">
            <p className="text-sm font-semibold text-ink">{section.title}</p>
            <ul className="space-y-2 text-sm text-slate-600">
              {section.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </Container>
    </footer>
  );
}
