from sqlalchemy import Column, Integer, String, Text, ForeignKey, Boolean
from sqlalchemy.orm import relationship
from database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, nullable=False)
    email = Column(String, unique=True, nullable=False)
    hashed_password = Column(String, nullable=False)
    problems = relationship("Problem", back_populates="creator")


class Problem(Base):
    __tablename__ = "problems"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    description = Column(Text, nullable=False)
    difficulty = Column(String, nullable=False)
    constraints = Column(Text)
    sample_input = Column(Text)
    sample_output = Column(Text)

    user_id = Column(Integer, ForeignKey("users.id"), nullable=True)

    creator = relationship("User", back_populates="problems")

    test_cases = relationship(
    "TestCase",
    back_populates="problem",
    cascade="all, delete-orphan"
)

class TestCase(Base):
    __tablename__ = "test_cases"

    id = Column(Integer, primary_key=True, index=True)

    problem_id = Column(
        Integer,
        ForeignKey("problems.id"),
        nullable=False
    )

    input = Column(Text, nullable=False)
    expected_output = Column(Text, nullable=False)

    is_hidden = Column(Boolean, default=True)

    problem = relationship("Problem", back_populates="test_cases")

class Submission(Base):
    __tablename__ = "submissions"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(
        Integer,
        ForeignKey("users.id"),
        nullable=False
    )

    problem_id = Column(
        Integer,
        ForeignKey("problems.id"),
        nullable=False
    )

    source_code = Column(Text, nullable=False)
    language = Column(String, nullable=False)
    status = Column(String, nullable=False)
    passed_testcases = Column(Integer, default=0)
    total_testcases = Column(Integer, default=0)
    execution_time = Column(String, nullable=True)

    user = relationship("User")
    problem = relationship("Problem")