
import { Routes, Route } from "react-router-dom";

import Hero from "./components/Hero";
import Navbar from "./components/navbar";
import ProblemsSection from "./components/ProblemsSection";

import ProblemDetails from "./pages/ProblemDetails";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import Submissions from "./pages/Submissions";

function App() {
    return (
        <>
            <Navbar />

            <Routes>
                {/* Homepage */}
                <Route
                    path="/"
                    element={
                        <>
                            <Hero />
                            <ProblemsSection />
                        </>
                    }
                />

                {/* Problem Details */}
                <Route
                    path="/problem/:id"
                    element={<ProblemDetails />}
                />

                {/* Login */}
                <Route
                    path="/login"
                    element={<Login />}
                />

                {/* User Profile */}
                <Route
                    path="/profile"
                    element={<Profile />}
                />

                {/* Submission History */}
                <Route
                    path="/submissions"
                    element={<Submissions />}
                />

            </Routes>
        </>
    );
}

export default App;
