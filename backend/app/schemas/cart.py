from pydantic import BaseModel, Field
from typing import Optional, List


class CartItemBase(BaseModel):
    product_id: int = Field(..., description='Product ID')
    quantity: int = Field(..., gt=0, description='Quantity')


class CartItemCreate(CartItemBase):
    pass


class CartItemUpdate(BaseModel):
    product_id: int = Field(..., description='Product ID')
    quantity: int = Field(..., gt=0, description='Quantity')


class CartItem(BaseModel):
    product_id: int
    name: str = Field(..., description='Product name')
    price: float = Field(..., description='Price')
    quantity: int = Field(..., gt=0, description='Quantity')
    subtotal: float = Field(..., description='Subtotal = Price * quantity')
    discount: float = Field(..., description='Discount')
    image_url: Optional[str] = Field(None, description='Image URL')


class CartResponse(BaseModel):
    items: List[CartItem] = Field(..., description='Items in cart')
    total: float = Field(..., description='Total price')
    discount: float = Field(..., description='Discount')
    items_count: int = Field(..., description='Total number of items')
