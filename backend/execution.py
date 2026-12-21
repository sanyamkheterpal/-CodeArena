
import requests
import time

JUDGE0_URL = "https://ce.judge0.com"

# Language IDs from our Judge0 language list
LANGUAGE_IDS = {
    "cpp": 105,
    "python": 100,
    "java": 91
}


def execute_code(source_code, language, stdin=""):

    # Find Judge0 language ID
    language_id = LANGUAGE_IDS.get(language)

    if not language_id:
        raise ValueError("Unsupported programming language")

    # Send code to Judge0
    response = requests.post(
        f"{JUDGE0_URL}/submissions",
        params={
            "base64_encoded": "false",
            "wait": "false"
        },
        json={
            "source_code": source_code,
            "language_id": language_id,
            "stdin": stdin
        },
        timeout=15
    )

    response.raise_for_status()

    token = response.json().get("token")

    if not token:
        raise RuntimeError("Judge0 did not return a submission token")

    # Check execution result
    for _ in range(15):

        result = requests.get(
            f"{JUDGE0_URL}/submissions/{token}",
            params={"base64_encoded": "false"},
            timeout=15
        )

        result.raise_for_status()
        data = result.json()

        status = data.get("status", {})

        # 1 = In Queue, 2 = Processing
        if status.get("id") not in [1, 2]:

            return {
                "status": status.get("description", "Unknown"),
                "stdout": data.get("stdout"),
                "stderr": data.get("stderr"),
                "compile_output": data.get("compile_output"),
                "time": data.get("time")
            }

        time.sleep(1)

    return {
        "status": "Processing",
        "stdout": None,
        "stderr": None,
        "compile_output": None,
        "time": None
    }
