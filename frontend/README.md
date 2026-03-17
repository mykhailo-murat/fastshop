# FastShop Frontend

React + TypeScript + Tailwind frontend for the existing FastAPI backend.

## Run locally

1. Install dependencies:

```bash
npm install
```

2. Start the frontend:

```bash
npm run dev
```

3. If the backend is not on `http://127.0.0.1:8000`, set:

```bash
VITE_API_BASE_URL=http://127.0.0.1:8000
```

## Notes

- The frontend is built against the current backend routes:
  - `GET /products/`
  - `GET /products/{product_id}`
  - `GET /products/category/{category_id}`
  - `GET /api/categories/`
- The backend currently does not expose pagination, sorting, or slug-based category routes, so the UI keeps those concerns local and minimal.
