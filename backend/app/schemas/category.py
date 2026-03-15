from pydantic import BaseModel, Field, validator


class CategoryBase(BaseModel):
    name: str = Field(..., min_length=5, max_length=100, description='Category name')
    slug: str = Field(..., min_length=5, max_length=100, description='Category slug')


class CategoryCreate(CategoryBase):
    pass


class CategoryResponse(CategoryBase):
    id: int = Field(..., description='Category id')

    class Config:
        form_attributes = True
