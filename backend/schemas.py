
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


# Code execution request
class ExecutionRequest(BaseModel):
    source_code: str = Field(min_length=1, max_length=20000)
    language: Literal["cpp", "python", "java"]
    stdin: str = ""


# Code execution response
class ExecutionResponse(BaseModel):
    status: str
    stdout: str | None = None
    stderr: str | None = None
    compile_output: str | None = None
    time: str | None = None
