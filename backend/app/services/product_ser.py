from fastapi import HTTPException, status
from ..schemas.product import ProductCreate, ProductResponse, ProductListResponse
from ..repositories.product_rep import ProductRep
from ..repositories.category_rep import CategoryRep
from typing import List
from sqlalchemy.orm import Session


class ProductSer:
    def __init__(self, db: Session):
        self.product_repository = ProductRep(db)
        self.category_repository = CategoryRep(db)

    def get_all_products(self) -> ProductListResponse:
        products = self.product_repository.get_all()
        products_resp = [ProductResponse.model_validate(prod) for prod in products]
        return ProductListResponse(items=products_resp, total=len(products_resp))

    def get_product_by_id(self, product_id: int) -> ProductResponse:
        product = self.product_repository.get_by_id(product_id)
        if not product:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail='Product not found')
        return ProductResponse.model_validate(product)

    def get_products_by_category_id(self, category_id: int) -> ProductListResponse:
        category = self.category_repository.get_by_id(category_id)
        if not category:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail='Category not found')
        products = self.product_repository.get_by_category_id(category.id)
        products_response = [ProductResponse.model_validate(product) for product in products]
        return ProductListResponse(items=products_response, total=len(products_response))

    def create_product(self, product_data: ProductCreate) -> ProductResponse:
        cat = self.category_repository.get_by_id(product_data.category_id)
        if not cat:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail='Category not found') 
        product = self.product_repository.create(product_data)
        return ProductResponse.model_validate(product)
