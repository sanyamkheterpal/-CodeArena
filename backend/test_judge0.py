
import requests

source_code = """
#include <iostream>
using namespace std;

int main() {
    cout << "Hello CodeArena!";
    return 0;
}
"""

try:
    response = requests.post(
        "https://ce.judge0.com/submissions/",
        params={
            "base64_encoded": "false",
            "wait": "false"
        },
        json={
            "source_code": source_code,
            "language_id": 105,
            "stdin": ""
        },
        timeout=20
    )

    print("STATUS:", response.status_code)
    print("RESPONSE:", response.text)

except Exception as e:
    print("ERROR:", repr(e))
