import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getSubmissionDetails } from "../services/api";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";
import "./SubmissionDetails.css";

function SubmissionDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [submission, setSubmission] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function fetchSubmission() {
            try {
                const data = await getSubmissionDetails(id);
                setSubmission(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        fetchSubmission();
    }, [id]);

    if (loading) return <p>Loading submission...</p>;
    if (error) return <p>{error}</p>;
    if (!submission) return <p>Submission not found.</p>;

    const languageMap = {
        cpp: "cpp",
        python: "python",
        java: "java"
    };

    return (
        <div className="submission-details">
            <button onClick={() => navigate("/submissions")}>
                ← Back to Submissions
            </button>

            <h1>Submission #{submission.id}</h1>

            <div className="submission-info">
                <p>
                    <strong>Problem:</strong> {submission.problem_title}
                </p>

                <p>
                    <strong>Language:</strong> {submission.language}
                </p>

                <p>
                    <strong>Status:</strong> {submission.status}
                </p>

                <p>
                    <strong>Test Cases:</strong>{" "}
                    {submission.passed_testcases}/{submission.total_testcases}
                </p>

                <p>
                    <strong>Execution Time:</strong>{" "}
                    {submission.execution_time ?? "N/A"}s
                </p>
            </div>

            <h2>Submitted Code</h2>

            <div className="code-container">
                <SyntaxHighlighter
                    language={languageMap[submission.language] || "text"}
                    style={vscDarkPlus}
                    showLineNumbers={true}
                    customStyle={{
                        margin: 0,
                        padding: "25px",
                        borderRadius: "10px",
                        fontSize: "14px",
                        lineHeight: "1.6"
                    }}
                >
                    {submission.source_code}
                </SyntaxHighlighter>
            </div>
        </div>
    );
}

export default SubmissionDetails;