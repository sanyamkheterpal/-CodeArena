
import os
import requests
from dotenv import load_dotenv

load_dotenv()

ONLINECOMPILER_URL = "https://api.onlinecompiler.io/api/run-code-sync/"

API_KEY = os.getenv("ONLINECOMPILER_API_KEY")

LANGUAGE_COMPILERS = {
    "cpp": "g++-15",
    "python": "python-3.14",
    "java": "openjdk-25"
}


def get_verdict(data, language):
    exit_code = data.get("exit_code")
    error = data.get("error") or ""

    if exit_code == 0 and data.get("status") == "success":
        return "Accepted"

    if exit_code == 124:
        return "Time Limit Exceeded"

    if exit_code == 137:
        return "Memory Limit Exceeded"

    # Identify common compilation errors
    compile_patterns = {
        "cpp": [
            "error:",
            "fatal error:",
            "undefined reference",
            "collect2:"
        ],
        "python": [
            "SyntaxError:",
            "IndentationError:",
            "TabError:"
        ],
        "java": [
            "error:",
            "cannot find symbol",
            "illegal start of",
            "reached end of file"
        ]
    }

    if any(
        pattern in error
        for pattern in compile_patterns.get(language, [])
    ):
        return "Compilation Error"

    return "Runtime Error"


def execute_code(source_code, language, stdin=""):

    if not API_KEY:
        raise RuntimeError("OnlineCompiler API key not configured")

    compiler = LANGUAGE_COMPILERS.get(language)

    if not compiler:
        raise ValueError("Unsupported programming language")

    headers = {
        "Authorization": API_KEY,
        "Content-Type": "application/json"
    }

    payload = {
        "compiler": compiler,
        "code": source_code,
        "input": stdin
    }

    try:
        response = requests.post(
            ONLINECOMPILER_URL,
            headers=headers,
            json=payload,
            timeout=60
        )

        response.raise_for_status()

        data = response.json()

        verdict = get_verdict(data, language)
        error = data.get("error") or ""

        return {
            "status": verdict,
            "stdout": data.get("output"),
            "stderr": error if verdict == "Runtime Error" else None,
            "compile_output": error if verdict == "Compilation Error" else None,
            "time": data.get("time")
        }

    except requests.exceptions.RequestException as e:
        raise RuntimeError(
            f"OnlineCompiler API request failed: {str(e)}"
        )
