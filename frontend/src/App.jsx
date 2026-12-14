
import { Routes, Route } from "react-router-dom";

import Hero from "./components/Hero";
import Navbar from "./components/navbar";
import ProblemsSection from "./components/ProblemsSection";
import ProblemDetails from "./pages/ProblemDetails";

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
            </Routes>
        </>
    );
}

export default App;
