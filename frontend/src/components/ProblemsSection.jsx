import { useNavigate } from "react-router-dom";
import ProblemCard from "./ProblemCard";
import "./ProblemsSection.css";
import { useState } from "react";

function ProblemsSection() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState("All");

  const problems = [
    {
      id: 1,
      title: "Two Sum",
      topic: "Array",
      difficulty: "Easy",
      acceptance: "49%",
    },
    {
      id: 2,
      title: "Longest Substring",
      topic: "String",
      difficulty: "Medium",
      acceptance: "35%",
    },
    {
      id: 3,
      title: "Median of Two Sorted Arrays",
      topic: "Array",
      difficulty: "Hard",
      acceptance: "42%",
    },
  ];

 const filteredProblems = problems.filter((problem) => {
  const matchesSearch = problem.title
    .toLowerCase()
    .includes(search.toLowerCase());

  const matchesDifficulty =
    difficulty === "All" || problem.difficulty === difficulty;

  return matchesSearch && matchesDifficulty;
});

  return (
    <section>
      <h2>Popular Problems</h2>

      <p className="problem-count">
  Showing {filteredProblems.length} of {problems.length} problems
</p>


     <div className="difficulty-filters">
  <button
    className={difficulty === "All" ? "active" : ""}
    onClick={() => setDifficulty("All")}
  >
    All
  </button>

  <button
    className={difficulty === "Easy" ? "active" : ""}
    onClick={() => setDifficulty("Easy")}
  >
    Easy
  </button>

  <button
    className={difficulty === "Medium" ? "active" : ""}
    onClick={() => setDifficulty("Medium")}
  >
    Medium
  </button>

  <button
    className={difficulty === "Hard" ? "active" : ""}
    onClick={() => setDifficulty("Hard")}
  >
    Hard
  </button>
</div>

      <input
        type="text"
        placeholder="Search problems..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

     {filteredProblems.map((problem) => (
  <ProblemCard
    key={problem.id}
    title={problem.title}
    topic={problem.topic}
    difficulty={problem.difficulty}
    acceptance={problem.acceptance}
    onClick={() => navigate(`/problem/${problem.id}`)}
  />
))}

      {filteredProblems.length === 0 && (
        <p>No problems found.</p>
      )}
    </section>
  );
}

export default ProblemsSection;
