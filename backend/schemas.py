
from pydantic import BaseModel, ConfigDict, Field
from typing import Literal


class UserCreate(BaseModel):
    username: str
    email: str
    password: str


class UserLogin(BaseModel):
    email: str
    password: str


class ProblemCreate(BaseModel):
    title: str = Field(min_length=3, max_length=100)
    description: str = Field(min_length=10)
    difficulty: Literal["Easy", "Medium", "Hard"]
    constraints: str
    sample_input: str
    sample_output: str

# Response schema for one problem
class ProblemResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    title: str
    description: str
    difficulty: str
    constraints: str | None = None
    sample_input: str | None = None
    sample_output: str | None = None


# Response schema for multiple problems
class ProblemListResponse(BaseModel):
    total: int
    skip: int
    limit: int
    problems: list[ProblemResponse]
