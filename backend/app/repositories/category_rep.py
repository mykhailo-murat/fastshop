from sqlalchemy.orm import Session
from sqlalchemy import select
from typing import List, Optional
from ..models import Category
from ..schemas.category import CategoryCreate


class CategoryRep:
    def __init__(self, db: Session):
        self.db = db

    def get_all(self) -> List[Category]:
        result = self.db.execute(select(Category))
        return list(result.scalars().all())

    def get_by_id(self, id: int) -> Optional[Category]:
        result = self.db.execute(select(Category).where(Category.id == id))
        return result.scalars().first()

    def get_by_slug(self, slug: str) -> Optional[Category]:
        result = self.db.execute(select(Category).where(Category.slug == slug))
        return result.scalars().first()

    def create(self, category_data: CategoryCreate) -> Category:
        db_category = Category(**category_data.model_dump())
        self.db.add(db_category)
        self.db.commit()
        self.db.refresh(db_category)
        return db_category
