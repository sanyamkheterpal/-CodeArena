
import "./ProblemDetails.css";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { getProblem } from "../services/api";

function ProblemDetails() {

    const { id } = useParams();

    const [language, setLanguage] = useState("cpp");
    const [problem, setProblem] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [output, setOutput] = useState("");

    const starterCode = {
        cpp: `#include <iostream>
using namespace std;

int main() {
    // Write your solution here
    return 0;
}`,

        python: `def solution():
    # Write your solution here
    pass`,

        java: `class Solution {
    public void solution() {
        // Write your solution here
    }
}`
    };

    const [code, setCode] = useState(starterCode.cpp);

    // Fetch problem from backend
    useEffect(() => {

        async function fetchProblem() {

            try {
                setLoading(true);
                setError("");

                const data = await getProblem(id);
                setProblem(data);

            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        fetchProblem();

    }, [id]);

    function handleLanguageChange(e) {

        const selectedLanguage = e.target.value;

        setLanguage(selectedLanguage);
        setCode(starterCode[selectedLanguage]);
    }

    if (loading) {
        return <p>Loading problem...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    if (!problem) {
        return <p>Problem not found.</p>;
    }

    return (

        <div className="problem-page">

            <h1>{problem.title}</h1>

            <div className="problem-tags">
                <span className="difficulty">
                    {problem.difficulty}
                </span>
            </div>

            <h2>Description</h2>

            <p>{problem.description}</p>

            <h2>Example</h2>

            <div className="example-box">

                <h3>Sample Input:</h3>
                <pre>{problem.sample_input || "Not provided"}</pre>

                <h3>Sample Output:</h3>
                <pre>{problem.sample_output || "Not provided"}</pre>

            </div>

            <h2>Constraints</h2>

            <p>
                {problem.constraints || "No constraints provided."}
            </p>

            <h2>Code Editor</h2>

            <div className="editor-toolbar">

                <select
                    value={language}
                    onChange={handleLanguageChange}
                >
                    <option value="cpp">C++</option>
                    <option value="python">Python</option>
                    <option value="java">Java</option>
                </select>

            </div>

            <textarea
                className="code-editor"
                value={code}
                onChange={(e) => setCode(e.target.value)}
            />

            <div className="editor-buttons">

                <button
                    className="run-btn"
                    onClick={() => setOutput("Code execution will be connected to the backend soon.")}
                >
                    Run Code
                </button>

                <button
                    className="submit-btn"
                    onClick={() => setOutput("Submission system will be connected soon.")}
                >
                    Submit
                </button>

            </div>

            <p className="output-message">{output}</p>

        </div>

    );
}

export default ProblemDetails;
