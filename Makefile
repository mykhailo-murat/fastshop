dev:
	docker compose -f docker-compose.yml -f docker-compose.dev.yml up

dev-build:
	docker compose -f docker-compose.yml -f docker-compose.dev.yml up --build

down:
	docker compose -f docker-compose.yml -f docker-compose.dev.yml down

prod:
	docker compose up

logs:
	docker compose -f docker-compose.yml -f docker-compose.dev.yml logs -f