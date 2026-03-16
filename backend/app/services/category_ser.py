from sqlalchemy.orm import Session
from typing import List
from ..repositories.category_rep import CategoryRep
from ..schemas.category import CategoryResponse, CategoryCreate
from fastapi import HTTPException, status


class CategorySer:
    def __init__(self, db: Session):
        self.repository = CategoryRep(db)

    def get_all_categories(self) -> List[CategoryResponse]:
        cats = self.repository.get_all()
        return [CategoryResponse.model_validate(cat) for cat in cats]

    def get_category_by_id(self, category_id: int) -> CategoryResponse:
        cat = self.repository.get_by_id(category_id)
        if not cat:
            raise HTTPException(status.HTTP_404_NOT_FOUND,
                                detail=f'Category with id {category_id} not found')
        return CategoryResponse.model_validate(cat)

    def create_category(self, category_data: CategoryCreate) -> CategoryResponse:
        cat = self.repository.create(category_data)
        return CategoryResponse.model_validate(cat)
