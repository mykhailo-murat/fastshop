from collections.abc import Generator
from pathlib import Path
from uuid import uuid4

import pytest
from sqlalchemy import create_engine
from sqlalchemy.orm import Session, sessionmaker

from backend.app.database import Base
from backend.app.models.category import Category
from backend.app.models.product import Product


@pytest.fixture
def db_session() -> Generator[Session, None, None]:
    temp_dir = Path("backend/tests/.tmp")
    temp_dir.mkdir(parents=True, exist_ok=True)
    db_path = temp_dir / f"test_products_{uuid4().hex}.db"
    engine = create_engine(
        f"sqlite:///{db_path}",
        connect_args={"check_same_thread": False},
    )
    testing_session_local = sessionmaker(
        autocommit=False,
        autoflush=False,
        bind=engine,
    )

    Base.metadata.create_all(bind=engine)
    session = testing_session_local()

    category = Category(name="Electronics", slug="electronics")
    session.add(category)
    session.flush()

    session.add_all(
        [
            Product(
                name="Wireless Headphones",
                description="Noise cancelling headphones",
                price=299.99,
                stock=10,
                category_id=category.id,
                image_url="https://example.com/headphones.jpg",
            ),
            Product(
                name="Mechanical Keyboard",
                description="Compact keyboard",
                price=129.99,
                stock=5,
                category_id=category.id,
                image_url="https://example.com/keyboard.jpg",
            ),
        ]
    )
    session.commit()

    try:
        yield session
    finally:
        session.close()
        Base.metadata.drop_all(bind=engine)
        engine.dispose()
        if db_path.exists():
            db_path.unlink()
