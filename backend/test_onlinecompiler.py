
import os
import requests
from dotenv import load_dotenv

load_dotenv()

API_KEY = os.getenv("ONLINECOMPILER_API_KEY")

if not API_KEY:
    print("ERROR: API key not found in .env")
    exit()

source_code = """
#include <iostream>
using namespace std;

int main() {
    cout << "Hello CodeArena!";
    return 0;
}
"""

url = "https://api.onlinecompiler.io/api/run-code-sync/"

headers = {
    "Authorization": API_KEY,
    "Content-Type": "application/json"
}

payload = {
    "compiler": "g++-15",
    "code": source_code,
    "input": ""
}

try:
    response = requests.post(
        url,
        headers=headers,
        json=payload,
        timeout=60
    )

    print("STATUS:", response.status_code)
    print("RESPONSE:", response.text)

except requests.exceptions.RequestException as e:
    print("ERROR:", str(e))
