
import "./ProblemDetails.css";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { getProblem, executeCode } from "../services/api";

function ProblemDetails() {

    const { id } = useParams();

    const [language, setLanguage] = useState("cpp");
    const [problem, setProblem] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [code, setCode] = useState(`#include <iostream>
using namespace std;

int main() {
    return 0;
}`);

    const [stdin, setStdin] = useState("");
    const [output, setOutput] = useState(null);
    const [executing, setExecuting] = useState(false);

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

        java: `class Main {
    public static void main(String[] args) {
        // Write your solution here
    }
}`
    };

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
        setOutput(null);
    }

    async function handleRunCode() {

        try {
            setExecuting(true);
            setOutput(null);

            const result = await executeCode(
                code,
                language,
                stdin
            );

            setOutput(result);

        } catch (err) {
            setOutput({
                status: "Error",
                stderr: err.message
            });

        } finally {
            setExecuting(false);
        }
    }

    if (loading) return <p>Loading problem...</p>;
    if (error) return <p>{error}</p>;
    if (!problem) return <p>Problem not found.</p>;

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
            <p>{problem.constraints || "No constraints provided."}</p>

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

            <h3>Custom Input (stdin)</h3>

            <textarea
                value={stdin}
                onChange={(e) => setStdin(e.target.value)}
                placeholder="Enter input for your program..."
            />

            <div className="editor-buttons">

                <button
                    className="run-btn"
                    onClick={handleRunCode}
                    disabled={executing}
                >
                    {executing ? "Running..." : "Run Code"}
                </button>

                <button
                    className="submit-btn"
                    onClick={() => alert("Submission system coming next!")}
                >
                    Submit
                </button>

            </div>

            {output && (
                <div className="output-message">

                    <h3>Execution Result: {output.status}</h3>

                    <h4>Output:</h4>
                    <pre>{output.stdout || "No output"}</pre>

                    {output.stderr && (
                        <>
                            <h4>Error:</h4>
                            <pre>{output.stderr}</pre>
                        </>
                    )}

                    {output.time && (
                        <p>Execution Time: {output.time}</p>
                    )}

                </div>
            )}

        </div>
    );
}

export default ProblemDetails;
