
import { useEffect, useState } from "react";
import { getSubmissions } from "../services/api";

function Submissions() {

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
        <div>
            <h1>My Submissions</h1>

            {loading && <p>Loading submissions...</p>}

            {error && <p>{error}</p>}

            {!loading && !error && submissions.length === 0 && (
                <p>No submissions found.</p>
            )}

            {!loading && !error && submissions.length > 0 && (
                <div>
                    {submissions.map((submission) => (
                        <div key={submission.id}>
                            <h3>
                                Submission #{submission.id}
                            </h3>

                            <p>
                                Problem ID: {submission.problem_id}
                            </p>

                            <p>
                                Status: {submission.status}
                            </p>

                            <p>
                                Test Cases: {submission.passed_testcases}/
                                {submission.total_testcases}
                            </p>

                            <p>
                                Execution Time: {submission.execution_time}s
                            </p>

                            <hr />
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default Submissions;
