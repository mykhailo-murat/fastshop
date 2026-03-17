from sqlalchemy.orm import Session, joinedload
from ..models.product import Product
from ..schemas.product import ProductCreate
from typing import Optional, List
from sqlalchemy import select


class ProductRep:
    def __init__(self, db: Session):
        self.db = db

    def get_all(self) -> List[Product]:
        result = self.db.execute(
            select(Product).options(joinedload(Product.category))
        )
        return list(result.scalars().unique().all())
        # can be empty

    def get_by_id(self, product_id: int) -> Optional[Product]:
        result = self.db.execute(
            select(Product)
            .options(joinedload(Product.category))
            .where(Product.id == product_id)
        )
        return result.scalars().first()

    def get_by_category_id(self, category_id: int) -> List[Product]:
        result = self.db.execute(
            select(Product).options(joinedload(Product.category)).where(Product.category_id == category_id))
        return list(result.scalars().unique().all())

    def create(self, product_data: ProductCreate) -> Product:
        db_product = Product(**product_data.model_dump())
        self.db.add(db_product)
        self.db.commit()
        self.db.refresh(db_product)
        return db_product

    def get_multiple_by_ids(self, product_ids: List[int]) -> List[Product]:
        result = self.db.execute(
            select(Product).options(joinedload(Product.category)).where(Product.id.in_(product_ids)))
        return list(result.scalars().all())
