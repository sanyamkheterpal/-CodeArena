
from pydantic import BaseModel


class UserCreate(BaseModel):
    username: str
    email: str
    password: str


class UserLogin(BaseModel):
    email: str
    password: str

class ProblemCreate(BaseModel):
    title: str
    description: str
    difficulty: str
    constraints: str
    sample_input: str
    sample_output: str