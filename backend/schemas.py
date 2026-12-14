
from pydantic import BaseModel


class ProductCreate(BaseModel):
    name: str
    description: str
    price: float
    image: str
    stock: int


class ProductResponse(BaseModel):
    id: int
    name: str
    description: str
    price: float
    image: str
    stock: int

    class Config:
        from_attributes = True

class UserCreate(BaseModel):
    name: str
    email: str
    password: str


class UserLogin(BaseModel):
    email: str
    password: str


class UserResponse(BaseModel):
    id: int
    name: str
    email: str

    class Config:
        from_attributes = True
