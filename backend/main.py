from fastapi.middleware.cors import CORSMiddleware
from fastapi import FastAPI, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from sqlalchemy import text
from execution import execute_code
from requests.exceptions import RequestException
from models import User, Problem, TestCase, Submission

from database import engine, Base, SessionLocal

from schemas import (
    UserCreate,
    UserLogin,
    ProblemCreate,
    ProblemResponse,
    ProblemListResponse,
    ExecutionRequest,
    ExecutionResponse,
    TestCaseCreate,
    TestCaseResponse,
    SubmissionCreate,
    SubmissionResponse,
    SubmissionDetailResponse,
    SubmissionListResponse
)
from security import hash_password, verify_password
from auth import get_current_user, create_access_token


app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
# Create database tables
Base.metadata.create_all(bind=engine)


# Database session
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@app.get("/")
def home():
    return {
        "message": "Welcome to CodeArena Backend!",
        "status": "Running"
    }


@app.get("/health")
def health_check():
    try:
        with engine.connect() as connection:
            connection.execute(text("SELECT 1"))

        return {
            "status": "healthy",
            "database": "connected"
        }

    except Exception as e:
        return {
            "status": "unhealthy",
            "database": "disconnected",
            "error": str(e)
        }


# User registration
@app.post("/register")
def register(user: UserCreate, db: Session = Depends(get_db)):
    existing_user = db.query(User).filter(
        User.email == user.email
    ).first()

    if existing_user:
        raise HTTPException(
            status_code=400,
            detail="Email already registered"
        )

    new_user = User(
        username=user.username,
        email=user.email,
        hashed_password=hash_password(user.password)
    )

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return {
        "message": "User registered successfully",
        "user_id": new_user.id,
        "username": new_user.username
    }


# User login with JWT
@app.post("/login")
def login(user: UserLogin, db: Session = Depends(get_db)):
    existing_user = db.query(User).filter(
        User.email == user.email
    ).first()

    if not existing_user:
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    if not verify_password(
        user.password,
        existing_user.hashed_password
    ):
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    access_token = create_access_token(
        data={"sub": str(existing_user.id)}
    )

    return {
        "message": "Login successful",
        "access_token": access_token,
        "token_type": "bearer"
    }


# Protected profile route
@app.get("/profile")
def get_profile(
    user_id: str = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    current_user = db.query(User).filter(
        User.id == int(user_id)
    ).first()

    if not current_user:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    return {
        "username": current_user.username,
        "email": current_user.email,
        "message": "Profile accessed successfully"
    }


# Create a problem (protected route)
@app.post("/problems")
def create_problem(
    problem: ProblemCreate,
    db: Session = Depends(get_db),
    user_id: str = Depends(get_current_user)
):
    new_problem = Problem(
        title=problem.title,
        description=problem.description,
        difficulty=problem.difficulty,
        constraints=problem.constraints,
        sample_input=problem.sample_input,
        sample_output=problem.sample_output,
        user_id=int(user_id)
    )

    db.add(new_problem)
    db.commit()
    db.refresh(new_problem)

    return {
        "message": "Problem created successfully",
        "problem_id": new_problem.id,
        "title": new_problem.title
    }


# Get problems with filtering, search and pagination
@app.get("/problems", response_model=ProblemListResponse)
def get_problems(
    difficulty: str | None = None,
    search: str = None,
    skip: int = Query(0, ge=0),
    limit: int = Query(10, ge=1, le=100),
    db: Session = Depends(get_db)
):
    query = db.query(Problem)

    if difficulty:
        query = query.filter(
            Problem.difficulty.ilike(difficulty)
        )

    if search:
        query = query.filter(
            Problem.title.ilike(f"%{search}%")
        )

    total = query.count()

    problems = query.offset(skip).limit(limit).all()

    return {
        "total": total,
        "skip": skip,
        "limit": limit,
        "problems": problems
    }


# Get a single problem by ID
@app.get(
    "/problems/{problem_id}",
    response_model=ProblemResponse
)
def get_problem(
    problem_id: int,
    db: Session = Depends(get_db)
):
    problem = db.query(Problem).filter(
        Problem.id == problem_id
    ).first()

    if not problem:
        raise HTTPException(
            status_code=404,
            detail="Problem not found"
        )

    return problem

# Add test case to a problem
@app.post(
    "/problems/{problem_id}/testcases",
    response_model=TestCaseResponse
)
def create_test_case(
    problem_id: int,
    testcase: TestCaseCreate,
    db: Session = Depends(get_db),
    user_id: str = Depends(get_current_user)
):
    problem = db.query(Problem).filter(
        Problem.id == problem_id
    ).first()

    if not problem:
        raise HTTPException(
            status_code=404,
            detail="Problem not found"
        )

    new_testcase = TestCase(
        problem_id=problem_id,
        input=testcase.input,
        expected_output=testcase.expected_output,
        is_hidden=testcase.is_hidden
    )

    db.add(new_testcase)
    db.commit()
    db.refresh(new_testcase)

    return new_testcase


# Execute user code using OnlineCompiler
@app.post("/execute", response_model=ExecutionResponse)
def run_code(
    request: ExecutionRequest,
    user_id: str = Depends(get_current_user)
):
    try:
        result = execute_code(
            source_code=request.source_code,
            language=request.language,
            stdin=request.stdin
        )

        return result

   
    except ValueError as e:
        raise HTTPException(
            status_code=400,
            detail=str(e)
        )

    except RequestException as e:
        print("ONLINECOMPILER ERROR:", repr(e))
        raise HTTPException(
            status_code=502,
            detail="Judge0 connection failed. Check backend terminal."
        )

    except RuntimeError as e:
        raise HTTPException(
            status_code=502,
            detail=str(e)
        )

# Submit solution and evaluate test cases
@app.post(
    "/problems/{problem_id}/submit",
    response_model=SubmissionResponse
)
def submit_solution(
    problem_id: int,
    request: SubmissionCreate,
    db: Session = Depends(get_db),
    user_id: str = Depends(get_current_user)
):
    # 1. Check whether problem exists
    problem = db.query(Problem).filter(
        Problem.id == problem_id
    ).first()

    if not problem:
        raise HTTPException(
            status_code=404,
            detail="Problem not found"
        )

    # 2. Fetch all test cases
    test_cases = db.query(TestCase).filter(
        TestCase.problem_id == problem_id
    ).order_by(TestCase.id).all()

    if not test_cases:
        raise HTTPException(
            status_code=400,
            detail="No test cases available for this problem"
        )

    passed = 0
    status = "Accepted"
    execution_time = None

    # 3. Run code against every test case
    for testcase in test_cases:
        result = execute_code(
            source_code=request.source_code,
            language=request.language,
            stdin=testcase.input
        )

        execution_time = result.get("time")
        
        print("TEST CASE INPUT:", repr(testcase.input))
        print("EXPECTED OUTPUT:", repr(testcase.expected_output))
        print("ACTUAL OUTPUT:", repr(result.get("stdout")))
        print("EXECUTION RESULT:", result)
        if result.get("status") != "Accepted":
         status = result.get("status", "Runtime Error")
         break

        actual_output = " ".join(
            (result.get("stdout") or "").split()
        )

        expected_output = " ".join(
            testcase.expected_output.split()
        )

        if actual_output != expected_output:
            status = "Wrong Answer"
            break

        passed += 1

    # 4. Save submission in database
    new_submission = Submission(
        user_id=int(user_id),
        problem_id=problem_id,
        source_code=request.source_code,
        language=request.language,
        status=status,
        passed_testcases=passed,
        total_testcases=len(test_cases),
        execution_time=execution_time
    )

    db.add(new_submission)
    db.commit()
    db.refresh(new_submission)

    return new_submission


# Get submission history of logged-in user

# Get submission history of logged-in user
@app.get(
    "/submissions",
    response_model=SubmissionListResponse
)
def get_submissions(
    skip: int = Query(0, ge=0),
    limit: int = Query(10, ge=1, le=100),
    db: Session = Depends(get_db),
    user_id: str = Depends(get_current_user)
):
    # 1. Join Submission and Problem tables
    query = db.query(
        Submission,
        Problem.title.label("problem_title")
    ).join(
        Problem,
        Submission.problem_id == Problem.id
    ).filter(
        Submission.user_id == int(user_id)
    )

    # 2. Count total submissions
    total = query.count()

    # 3. Fetch submissions with pagination
    results = query.order_by(
        Submission.id.desc()
    ).offset(skip).limit(limit).all()

    # 4. Prepare response data
    submissions = []

    for submission, problem_title in results:
        submissions.append({
            "id": submission.id,
            "problem_id": submission.problem_id,
            "problem_title": problem_title,
            "status": submission.status,
            "passed_testcases": submission.passed_testcases,
            "total_testcases": submission.total_testcases,
            "execution_time": submission.execution_time
        })

    # 5. Return response
    return {
        "total": total,
        "skip": skip,
        "limit": limit,
        "submissions": submissions
    }



# Get details of an individual submission
@app.get(
    "/submissions/{submission_id}",
    response_model=SubmissionDetailResponse
)
@app.get(
    "/submissions/{submission_id}",
    response_model=SubmissionDetailResponse
)
def get_submission_details(
    submission_id: int,
    db: Session = Depends(get_db),
    user_id: str = Depends(get_current_user)
):
    result = db.query(
        Submission,
        Problem.title.label("problem_title")
    ).join(
        Problem,
        Submission.problem_id == Problem.id
    ).filter(
        Submission.id == submission_id,
        Submission.user_id == int(user_id)
    ).first()

    if not result:
        raise HTTPException(
            status_code=404,
            detail="Submission not found"
        )

    submission, problem_title = result

    return {
        "id": submission.id,
        "user_id": submission.user_id,
        "problem_id": submission.problem_id,
        "problem_title": problem_title,
        "source_code": submission.source_code,
        "language": submission.language,
        "status": submission.status,
        "passed_testcases": submission.passed_testcases,
        "total_testcases": submission.total_testcases,
        "execution_time": submission.execution_time
    }