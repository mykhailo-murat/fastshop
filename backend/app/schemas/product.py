from pydantic import BaseModel, Field, ConfigDict
from datetime import datetime
from typing import Optional, List
from .category import CategoryResponse


class ProductBase(BaseModel):
    name: str = Field(..., min_length=5, max_length=200, description='Product name')
    description: Optional[str] = Field(None, description='Product description')
    price: float = Field(..., gt=0, description='Product price')
    stock: int = Field(..., gt=0, description='Product stock')
    category_id: int = Field(..., description='Product category')
    image_url: Optional[str] = Field(None, description='Product image url')


class ProductCreate(ProductBase):
    pass


class ProductResponse(BaseModel):
    id: int = Field(..., description='Product id')
    name: str
    description: Optional[str]
    price: float
    stock: int
    category_id: int
    image_url: Optional[str]
    created_at: datetime
    category: CategoryResponse = Field(..., description='Product category')

    model_config = ConfigDict(from_attributes=True)


class ProductListResponse(BaseModel):
    items: List[ProductResponse]
    total: int = Field(..., description='Product total')
