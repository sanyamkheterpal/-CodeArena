
import { Routes, Route } from "react-router-dom";

import Hero from "./components/Hero";
import Navbar from "./components/navbar";
import ProblemsSection from "./components/ProblemsSection";
import ProblemDetails from "./pages/ProblemDetails";
import Login from "./pages/Login";
import Profile from "./pages/Profile";

function App() {
    return (
        <>
            <Navbar />

            <Routes>
                <Route
                    path="/"
                    element={
                        <>
                            <Hero />
                            <ProblemsSection />
                        </>
                    }
                />

                <Route
                    path="/problem/:id"
                    element={<ProblemDetails />}
                />

                <Route
                    path="/login"
                    element={<Login />}
                />

                <Route
                    path="/profile"
                    element={<Profile />}
                />
            </Routes>
        </>
    );
}

export default App;
