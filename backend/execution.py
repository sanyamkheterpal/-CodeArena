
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

        return {
            "status": (
                "Accepted"
                if data.get("status") == "success"
                and data.get("exit_code") == 0
                else "Error"
            ),
            "stdout": data.get("output"),
            "stderr": data.get("error"),
            "compile_output": None,
            "time": data.get("time")
        }

    except requests.exceptions.RequestException as e:
        raise RuntimeError(
            f"OnlineCompiler API request failed: {str(e)}"
        )
