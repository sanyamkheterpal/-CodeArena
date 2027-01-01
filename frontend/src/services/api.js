
const API_URL = "http://127.0.0.1:8000";

export async function getProblems(search = "", difficulty = "All") {
    const params = new URLSearchParams();

    if (search) {
        params.append("search", search);
    }

    if (difficulty !== "All") {
        params.append("difficulty", difficulty);
    }

    const response = await fetch(
        `${API_URL}/problems?${params.toString()}`
    );

    if (!response.ok) {
        throw new Error("Failed to fetch problems");
    }

    return await response.json();
}

export async function getProblem(id) {
    const response = await fetch(`${API_URL}/problems/${id}`);

    if (!response.ok) {
        throw new Error("Problem not found");
    }

    return await response.json();
}


export async function loginUser(email, password) {
    const response = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            email: email,
            password: password
        })
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.detail || "Login failed");
    }

    localStorage.setItem("token", data.access_token);

    return data;
}

export async function executeCode(source_code, language, stdin = "") {

    const token = localStorage.getItem("token");

    if (!token) {
        throw new Error("Please login first.");
    }

    const response = await fetch(`${API_URL}/execute`, {
        method: "POST",

        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },

        body: JSON.stringify({
            source_code,
            language,
            stdin
        })
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.detail || "Code execution failed");
    }

    return data;
}


export async function getProfile() {
    const token = localStorage.getItem("token");

    if (!token) {
        throw new Error("Please login first.");
    }

    const response = await fetch(`${API_URL}/profile`, {
        method: "GET",
        headers: {
            "Authorization": `Bearer ${token}`
        }
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.detail || "Failed to fetch profile");
    }

    return data;
}


export async function getSubmissions() {
    const token = localStorage.getItem("token");

    if (!token) {
        throw new Error("Please login first.");
    }

    const response = await fetch(
        `${API_URL}/submissions?skip=0&limit=10`,
        {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`
            }
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.detail || "Failed to fetch submissions");
    }

    return data;
}


export async function getSubmissionDetails(id) {
    const token = localStorage.getItem("token");

    if (!token) {
        throw new Error("Please login first.");
    }

    const response = await fetch(
        `${API_URL}/submissions/${id}`,
        {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`
            }
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.detail || "Failed to fetch submission details"
        );
    }

    return data;
}
