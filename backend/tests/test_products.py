import pytest
from fastapi import HTTPException
from sqlalchemy.orm import Session

from backend.app.services.product_ser import ProductSer


def test_get_products_returns_items_and_total(db_session: Session) -> None:
    response = ProductSer(db_session).get_all_products()

    assert response.total == 2
    assert len(response.items) == 2
    assert response.items[0].category.slug == "electronics"


def test_get_product_by_id_returns_single_product(db_session: Session) -> None:
    response = ProductSer(db_session).get_product_by_id(1)

    assert response.id == 1
    assert response.name == "Wireless Headphones"
    assert response.stock == 10


def test_get_products_by_category_returns_matching_products(db_session: Session) -> None:
    response = ProductSer(db_session).get_products_by_category_id(1)

    assert response.total == 2
    assert {item.name for item in response.items} == {
        "Wireless Headphones",
        "Mechanical Keyboard",
    }


def test_get_product_by_id_raises_404_for_missing_product(db_session: Session) -> None:
    with pytest.raises(HTTPException) as exc_info:
        ProductSer(db_session).get_product_by_id(999)

    assert exc_info.value.status_code == 404
    assert exc_info.value.detail == "Product not found"
