import { Link } from "react-router-dom";

import { Container } from "../components/ui/Container";

export function NotFoundPage() {
  return (
    <Container className="py-16">
      <div className="surface p-10">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-clay">
          404
        </p>
        <h1 className="mt-3 text-3xl font-semibold text-ink">Page not found</h1>
        <p className="mt-4 max-w-xl text-sm leading-6 text-slate-600">
          The requested route does not exist in this frontend application.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex rounded-2xl bg-ink px-5 py-3 text-sm font-medium text-white transition hover:bg-clay"
        >
          Return home
        </Link>
      </div>
    </Container>
  );
}
