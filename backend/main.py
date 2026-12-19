
from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import text
from auth import get_current_user
from database import engine, Base, SessionLocal
from models import User , Problem
from schemas import UserCreate, UserLogin , ProblemCreate
from security import hash_password, verify_password
from auth import create_access_token


import models

app = FastAPI()


# Database session
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


# Create database tables
Base.metadata.create_all(bind=engine)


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

@app.post("/problems")
def create_problem(
    problem: ProblemCreate,
    db: Session = Depends(get_db)
):
    new_problem = Problem(
        title=problem.title,
        description=problem.description,
        difficulty=problem.difficulty,
        constraints=problem.constraints,
        sample_input=problem.sample_input,
        sample_output=problem.sample_output
    )

    db.add(new_problem)
    db.commit()
    db.refresh(new_problem)

    return {
        "message": "Problem created successfully",
        "problem_id": new_problem.id,
        "title": new_problem.title
    }

@app.get("/problems")
def get_problems(
    difficulty: str = None,
    search: str = None,
    db: Session = Depends(get_db)
):
    query = db.query(Problem)

    if difficulty:
      query = query.filter(Problem.difficulty.ilike(difficulty))
    if search:
        query = query.filter(Problem.title.ilike(f"%{search}%"))

    problems = query.all()

    return problems

@app.get("/problems/{problem_id}")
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