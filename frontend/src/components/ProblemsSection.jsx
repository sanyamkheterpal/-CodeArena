
import { useNavigate } from "react-router-dom";
import ProblemCard from "./ProblemCard";
import "./ProblemsSection.css";
import { useState, useEffect } from "react";
import { getProblems } from "../services/api";

function ProblemsSection() {

    const navigate = useNavigate();

    const [search, setSearch] = useState("");
    const [difficulty, setDifficulty] = useState("All");

    const [problems, setProblems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        const fetchProblems = async () => {

            try {
                setLoading(true);
                setError("");

                const data = await getProblems(search, difficulty);

                setProblems(data.problems);

            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchProblems();

    }, [search, difficulty]);

    return (
        <section>

            <h2>Popular Problems</h2>

            <p className="problem-count">
                Showing {problems.length} problems
            </p>

            <div className="difficulty-filters">

                {["All", "Easy", "Medium", "Hard"].map((level) => (
                    <button
                        key={level}
                        className={difficulty === level ? "active" : ""}
                        onClick={() => setDifficulty(level)}
                    >
                        {level}
                    </button>
                ))}

            </div>

            <input
                type="text"
                placeholder="Search problems..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            {loading && <p>Loading problems...</p>}

            {error && <p>{error}</p>}

            {!loading && !error && problems.map((problem) => (

                <ProblemCard
                    key={problem.id}
                    title={problem.title}
                    difficulty={problem.difficulty}
                    onClick={() => navigate(`/problem/${problem.id}`)}
                />

            ))}

            {!loading && !error && problems.length === 0 && (
                <p>No problems found.</p>
            )}

        </section>
    );
}

export default ProblemsSection;
