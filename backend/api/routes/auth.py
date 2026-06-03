from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

router = APIRouter()

class LoginRequest(BaseModel):
    email: str
    password: str


@router.post("/login")
def login(data: LoginRequest):
    if not data.email or not data.password:
        raise HTTPException(status_code=400, detail="Email and password are required")

    return {
        "message": "Login successful",
        "user": {
            "email": data.email,
            "role": "farmer",
        },
    }


class RegisterRequest(BaseModel):
    name: str
    email: str
    password: str


@router.post("/register")
def register(data: RegisterRequest):
    return {
        "message": "Registration completed",
        "user": {
            "name": data.name,
            "email": data.email,
        },
    }
