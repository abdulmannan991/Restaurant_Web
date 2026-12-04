from pydantic import BaseModel, EmailStr
from datetime import datetime


# ── Auth ──
class SignupRequest(BaseModel):
    name: str
    email: EmailStr
    password: str


class LoginRequest(BaseModel):
    email: EmailStr
    password: str


class UserResponse(BaseModel):
    id: str
    email: str
    name: str
    role: str

    class Config:
        from_attributes = True


class AuthResponse(BaseModel):
    token: str
    user: UserResponse


# ── Menu ──
class MenuItemCreate(BaseModel):
    name: str
    price: float
    category: str
    rating: float = 0.0
    image: str
    description: str
    discount: float | None = None


class MenuItemUpdate(BaseModel):
    name: str | None = None
    price: float | None = None
    category: str | None = None
    rating: float | None = None
    image: str | None = None
    description: str | None = None
    discount: float | None = None


class MenuItemResponse(BaseModel):
    id: int
    name: str
    price: float
    category: str
    rating: float
    image: str
    description: str
    discount: float | None = None

    class Config:
        from_attributes = True


# ── Orders ──
class OrderItemCreate(BaseModel):
    menu_item_id: int
    quantity: int


class OrderCreate(BaseModel):
    items: list[OrderItemCreate]
    service_type: str
    table_number: str | None = None
    delivery_name: str | None = None
    delivery_phone: str | None = None
    delivery_address: str | None = None
    guest_name: str | None = None


class OrderItemResponse(BaseModel):
    id: int
    menu_item_id: int
    name: str
    quantity: int
    price_at_time: float
    discount_at_time: float | None = None
    image: str

    class Config:
        from_attributes = True


class OrderResponse(BaseModel):
    id: str
    user_id: str
    user_name: str
    total: float
    status: str
    service_type: str
    table_number: str | None = None
    delivery_name: str | None = None
    delivery_phone: str | None = None
    delivery_address: str | None = None
    created_at: datetime
    items: list[OrderItemResponse] = []

    class Config:
        from_attributes = True


class OrderStatusUpdate(BaseModel):
    status: str


# ── Contact ──
class ContactCreate(BaseModel):
    name: str
    email: EmailStr
    message: str


class ContactResponse(BaseModel):
    id: int
    name: str
    email: str
    message: str
    created_at: datetime

    class Config:
        from_attributes = True
