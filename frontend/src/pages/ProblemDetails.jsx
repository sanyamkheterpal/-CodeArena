
import "./ProblemDetails.css";
import { useState } from "react";
function ProblemDetails() {
    const [language, setLanguage] = useState("cpp");
    const starterCode = {
  cpp: `#include <iostream>
using namespace std;

int main() {
    // Write your solution here
    return 0;
}`,

  python: `def twoSum(nums, target):
    # Write your solution here
    pass`,

  java: `class Solution {
    public int[] twoSum(int[] nums, int target) {
        // Write your solution here
        return new int[]{};
    }
}`
};

const [code, setCode] = useState(starterCode.cpp);
const [output, setOutput] = useState("");
function handleLanguageChange(e) {
  const selectedLanguage = e.target.value;

  setLanguage(selectedLanguage);
  setCode(starterCode[selectedLanguage]);
}
  return (
    <div className="problem-page">

      <h1>Two Sum</h1>

      <div className="problem-tags">
        <span className="difficulty">Easy</span>
        <span>Array</span>
        <span>Hash Table</span>
      </div>

      <h2>Description</h2>

      <p>
        Given an array of integers nums and an integer target,
        return the indices of the two numbers such that they
        add up to target.
      </p>

      <p>
        You may assume that each input would have exactly
        one solution, and you may not use the same element twice.
      </p>

<h2>Examples</h2>

<div className="example-box">
  <h3>Example 1:</h3>
  <p>Input: nums = [2,7,11,15], target = 9</p>
  <p>Output: [0,1]</p>
  <p>Explanation: nums[0] + nums[1] = 9.</p>
</div>

<div className="example-box">
  <h3>Example 2:</h3>
  <p>Input: nums = [3,2,4], target = 6</p>
  <p>Output: [1,2]</p>
</div>

<h2>Constraints</h2>

<ul className="constraints">
  <li>2 ≤ nums.length ≤ 10⁴</li>
  <li>-10⁹ ≤ nums[i] ≤ 10⁹</li>
  <li>-10⁹ ≤ target ≤ 10⁹</li>
  <li>Only one valid answer exists.</li>
</ul>


<h2>Code Editor</h2>

<div className="editor-toolbar">
 <select value={language} onChange={handleLanguageChange}>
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
