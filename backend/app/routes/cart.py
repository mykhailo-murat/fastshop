from fastapi import APIRouter, Depends, status
from pydantic import BaseModel, Field
from sqlalchemy.orm import Session
from ..database import get_db
from ..services.cart_ser import CartSer
from ..schemas.cart import CartResponse, CartItemUpdate, CartItemCreate
from typing import Dict

router = APIRouter(
    prefix="/cart",
    tags=["cart"],
)


class AddToCartRequest(BaseModel):
    product_id: int
    quantity: int
    cart: Dict[int, int] = Field(default_factory=dict)


class UpdateCartRequest(BaseModel):
    product_id: int
    quantity: int
    cart: Dict[int, int] = Field(default_factory=dict)


class RemoveCartRequest(BaseModel):
    cart: Dict[int, int] = Field(default_factory=dict)


class CartDetailsRequest(BaseModel):
    cart: Dict[int, int] = Field(default_factory=dict)


@router.post("/add", status_code=status.HTTP_201_CREATED)
def add(request: AddToCartRequest, db: Session = Depends(get_db)):
    service = CartSer(db)
    item = CartItemCreate(product_id=request.product_id, quantity=request.quantity)
    update = service.add_to_cart(request.cart, item)
    return {"cart": update}


@router.get("/", status_code=status.HTTP_200_OK)
def get_cart(cart_data: Dict[int, int], db: Session = Depends(get_db)):
    service = CartSer(db)
    return service.get_cart_details(cart_data)


@router.post("/details", response_model=CartResponse, status_code=status.HTTP_200_OK)
def get_cart_details(request: CartDetailsRequest, db: Session = Depends(get_db)):
    service = CartSer(db)
    return service.get_cart_details(request.cart)


@router.put("/update", status_code=status.HTTP_200_OK)
def update_cart_item(request: UpdateCartRequest, db: Session = Depends(get_db)):
    service = CartSer(db)
    item = CartItemUpdate(product_id=request.product_id, quantity=request.quantity)
    update = service.update_cart_item(request.cart, item)
    return {"cart": update}


@router.delete("/remove/{product_id}", status_code=status.HTTP_200_OK)
def remove_cart_item(product_id: int, request: RemoveCartRequest, db: Session = Depends(get_db)):
    service = CartSer(db)
    update = service.remove_cart_item(request.cart, product_id)
    return {"cart": update}
