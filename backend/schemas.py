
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

    # Create a test case
class TestCaseCreate(BaseModel):
    input: str
    expected_output: str
    is_hidden: bool = True


# Test case response
class TestCaseResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    problem_id: int
    input: str
    expected_output: str
    is_hidden: bool

class SubmissionCreate(BaseModel):
    source_code: str = Field(min_length=1, max_length=20000)
    language: Literal["cpp", "python", "java"]


class SubmissionResponse(BaseModel):
    id: int
    problem_id: int
    problem_title: str
    status: str
    passed_testcases: int
    total_testcases: int
    execution_time: str | None = None

    model_config = ConfigDict(from_attributes=True)


# Detailed submission response
class SubmissionDetailResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    user_id: int
    problem_id: int
    problem_title: str
    source_code: str
    language: str
    status: str
    passed_testcases: int
    total_testcases: int
    execution_time: str | None = None
    


# Submission history response
class SubmissionListResponse(BaseModel):
    total: int
    skip: int
    limit: int
    submissions: list[SubmissionResponse]
