"""Seed the FastShop database with deterministic demo data."""

from __future__ import annotations

from sqlalchemy import delete
from sqlalchemy.orm import Session

from app.database import SessionLocal, init_db
from app.models.category import Category
from app.models.product import Product


CATEGORIES: list[dict[str, str]] = [
    {"name": "Electronics", "slug": "electronics"},
    {"name": "Clothing", "slug": "clothing"},
    {"name": "Books", "slug": "books"},
    {"name": "Home & Garden", "slug": "home-garden"},
]

PRODUCTS: list[dict[str, object]] = [
    {
        "name": "Wireless Headphones",
        "description": (
            "Premium wireless headphones with active noise cancellation, "
            "comfortable ear cushions, and up to 30 hours of battery life."
        ),
        "price": 299.99,
        "stock": 18,
        "category_slug": "electronics",
        "image_url": "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=900",
    },
    {
        "name": "Smart Watch Pro",
        "description": (
            "Advanced smartwatch with heart-rate tracking, GPS, and a bright "
            "display designed for daily training and notifications."
        ),
        "price": 399.99,
        "stock": 12,
        "category_slug": "electronics",
        "image_url": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900",
    },
    {
        "name": "Laptop Stand",
        "description": (
            "Adjustable aluminum laptop stand that improves posture and creates "
            "a cleaner desk setup for focused work."
        ),
        "price": 49.99,
        "stock": 30,
        "category_slug": "electronics",
        "image_url": "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=900",
    },
    {
        "name": "USB-C Hub",
        "description": (
            "Compact USB-C hub with HDMI, USB-A, and SD card support for "
            "travel-friendly workstation expansion."
        ),
        "price": 79.99,
        "stock": 24,
        "category_slug": "electronics",
        "image_url": "https://images.unsplash.com/photo-1625948515291-69613efd103f?w=900",
    },
    {
        "name": "Mechanical Keyboard",
        "description": (
            "Compact mechanical keyboard with tactile switches and a durable "
            "frame built for long writing and coding sessions."
        ),
        "price": 129.99,
        "stock": 16,
        "category_slug": "electronics",
        "image_url": "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=900",
    },
    {
        "name": "Running Shoes",
        "description": (
            "Breathable running shoes with lightweight cushioning and a stable "
            "sole for everyday workouts."
        ),
        "price": 129.99,
        "stock": 22,
        "category_slug": "clothing",
        "image_url": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900",
    },
    {
        "name": "Everyday Hoodie",
        "description": (
            "Soft cotton-blend hoodie with a clean silhouette suitable for "
            "casual wear in every season."
        ),
        "price": 69.99,
        "stock": 28,
        "category_slug": "clothing",
        "image_url": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=900",
    },
    {
        "name": "Python Programming Guide",
        "description": (
            "A practical guide to Python fundamentals, application design, and "
            "real-world coding patterns for growing developers."
        ),
        "price": 45.99,
        "stock": 40,
        "category_slug": "books",
        "image_url": "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=900",
    },
    {
        "name": "Design Systems Handbook",
        "description": (
            "A detailed book on visual systems, interface consistency, and the "
            "workflows behind scalable product design."
        ),
        "price": 39.99,
        "stock": 26,
        "category_slug": "books",
        "image_url": "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=900",
    },
    {
        "name": "Cooking Masterclass",
        "description": (
            "A collection of recipes and kitchen techniques with clear "
            "step-by-step guidance for home cooks."
        ),
        "price": 49.99,
        "stock": 14,
        "category_slug": "books",
        "image_url": "https://images.unsplash.com/photo-1589998059171-988d887df646?w=900",
    },
    {
        "name": "Plant Pot Set",
        "description": (
            "Set of three ceramic plant pots with drainage trays for herbs, "
            "succulents, and indoor greenery."
        ),
        "price": 34.99,
        "stock": 20,
        "category_slug": "home-garden",
        "image_url": "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=900",
    },
    {
        "name": "LED Desk Lamp",
        "description": (
            "Adjustable desk lamp with multiple brightness modes and warm-to-cool "
            "light settings for reading or focused work."
        ),
        "price": 59.99,
        "stock": 19,
        "category_slug": "home-garden",
        "image_url": "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=900",
    },
    {
        "name": "Throw Pillow Set",
        "description": (
            "Decorative pillow set with removable covers that adds texture and "
            "comfort to sofas and beds."
        ),
        "price": 39.99,
        "stock": 25,
        "category_slug": "home-garden",
        "image_url": "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=900",
    },
    {
        "name": "Garden Tool Kit",
        "description": (
            "Durable gardening tool kit with core hand tools and a compact "
            "storage bag for home garden maintenance."
        ),
        "price": 79.99,
        "stock": 11,
        "category_slug": "home-garden",
        "image_url": "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=900",
    },
]


def recreate_categories(db: Session) -> dict[str, Category]:
    """Delete existing categories and recreate them from the seed data."""
    db.execute(delete(Product))
    db.execute(delete(Category))
    db.commit()

    categories: dict[str, Category] = {}
    for payload in CATEGORIES:
        category = Category(**payload)
        db.add(category)
        categories[payload["slug"]] = category

    db.commit()

    for category in categories.values():
        db.refresh(category)

    return categories


def create_products(db: Session, categories: dict[str, Category]) -> None:
    """Create products linked to the seeded categories."""
    products: list[Product] = []

    for payload in PRODUCTS:
        category_slug = str(payload["category_slug"])
        category = categories[category_slug]

        product_data = {
            key: value
            for key, value in payload.items()
            if key != "category_slug"
        }
        product_data["category_id"] = category.id

        products.append(Product(**product_data))

    db.add_all(products)
    db.commit()


def summarize_seed(db: Session) -> tuple[int, int]:
    """Return the total number of categories and products after seeding."""
    categories_count = db.query(Category).count()
    products_count = db.query(Product).count()
    return categories_count, products_count


def ensure_seed_payload_is_valid() -> None:
    """Fail fast if the static seed payload is inconsistent."""
    category_slugs = {category["slug"] for category in CATEGORIES}

    for payload in PRODUCTS:
        if payload["category_slug"] not in category_slugs:
            raise ValueError(
                f"Unknown category_slug in seed data: {payload['category_slug']}"
            )
        if int(payload["stock"]) <= 0:
            raise ValueError(f"Invalid stock value in seed data: {payload['name']}")
        if float(payload["price"]) <= 0:
            raise ValueError(f"Invalid price value in seed data: {payload['name']}")


def seed_database() -> None:
    """Initialize the schema and replace the demo catalog data."""
    ensure_seed_payload_is_valid()
    init_db()

    db = SessionLocal()
    try:
        categories = recreate_categories(db)
        create_products(db, categories)
        categories_count, products_count = summarize_seed(db)
        print(
            f"Database seeded successfully: "
            f"{categories_count} categories, {products_count} products."
        )
    except Exception:
        db.rollback()
        raise
    finally:
        db.close()


if __name__ == "__main__":
    seed_database()
