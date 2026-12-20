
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