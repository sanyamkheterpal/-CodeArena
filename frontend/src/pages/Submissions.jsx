
import "./Submissions.css";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getSubmissions } from "../services/api";

function Submissions() {
    const navigate = useNavigate();

    const [submissions, setSubmissions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchSubmissions = async () => {
            try {
                const data = await getSubmissions();
                setSubmissions(data.submissions);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchSubmissions();
    }, []);

    return (
        <div className="submissions-container">
            <h1>My Submissions</h1>

            {loading && <p>Loading submissions...</p>}

            {error && <p>{error}</p>}

            {!loading && !error && submissions.length === 0 && (
                <p>No submissions found.</p>
            )}

            {!loading && !error && submissions.length > 0 && (
                <div>
                    {submissions.map((submission) => {
                        let statusClass = "error";

                        if (submission.status === "Accepted") {
                            statusClass = "accepted";
                        } else if (submission.status === "Wrong Answer") {
                            statusClass = "wrong";
                        }

                        return (
                            <div
                                className="submission-card"
                                key={submission.id}
                                onClick={() =>
                                    navigate(`/submissions/${submission.id}`)
                                }
                                style={{ cursor: "pointer" }}
                            >
                                <h3>
                                    Submission #{submission.id}
                                </h3>

                                <p>
                                    Problem: {submission.problem_title}
                                </p>

                                <p>
                                    Status:{" "}
                                    <span className={`status ${statusClass}`}>
                                        {submission.status}
                                    </span>
                                </p>

                                <p>
                                    Test Cases: {submission.passed_testcases}/
                                    {submission.total_testcases}
                                </p>

                                <p>
                                    Execution Time: {submission.execution_time}s
                                </p>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}

export default Submissions;
