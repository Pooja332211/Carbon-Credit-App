from fastapi import APIRouter

from pydantic import BaseModel

from core.security import (

    hash_password,

    verify_password,

    create_access_token,
)

router = APIRouter()

# TEMP DATABASE

fake_users_db = []


class RegisterRequest(
    BaseModel
):

    name: str

    password: str


class LoginRequest(
    BaseModel
):

    name: str

    password: str


# REGISTER

@router.post("/register")
def register(
    data: RegisterRequest
):

    hashed_pw = hash_password(
        data.password
    )

    user = {

        "name":
            data.name,

        "password":
            hashed_pw,
    }

    fake_users_db.append(
        user
    )

    token = create_access_token({

        "sub":
            data.name
    })

    return {

        "message":
            "User registered",

        "token":
            token,
    }


# LOGIN

@router.post("/login")
def login(
    data: LoginRequest
):

    for user in fake_users_db:

        if (
            user["name"] ==
            data.name
        ):

            valid = verify_password(

                data.password,

                user["password"]
            )

            if valid:

                token = create_access_token({

                    "sub":
                        data.name
                })

                return {

                    "message":
                        "Login success",

                    "token":
                        token,
                }

    return {
        "error":
            "Invalid credentials"
    }