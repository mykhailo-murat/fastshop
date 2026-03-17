# Docker Setup

## Services

- `backend`: FastAPI app running with `uv` and Uvicorn reload on port `8000`
- `frontend`: Vite dev server on port `3000`
- `nginx`: reverse proxy on port `8080`

## Start the stack

```bash
docker compose up --build
```

Then open:

- `http://localhost:8080` for the full app through nginx
- `http://localhost:3000` for the Vite dev server directly
- `http://localhost:8000/api/docs` for FastAPI docs directly

## Seed the database inside Docker

```bash
docker compose exec backend uv run python seed_data.py
```

## Notes

- The backend image uses `uv` with `pyproject.toml` and `uv.lock`.
- The frontend talks to the backend through nginx with a relative API base URL.
- Product frontend routes use `/product/:id` so they do not collide with the backend `/products/...` API paths.
