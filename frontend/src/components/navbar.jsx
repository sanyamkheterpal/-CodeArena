
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Navbar.css";

function Navbar() {
    const navigate = useNavigate();
    const { isLoggedIn, logout } = useAuth();

    function handleLogout() {
        logout();
        navigate("/login");
    }

    return (
        <nav className="navbar">

            <div className="logo" onClick={() => navigate("/")}>
                CodeArena<span>.</span>
            </div>

          <div className="nav-links">
    <a href="/">Home</a>
    <a href="/#problems">Problems</a>
    <a href="/#contests">Contests</a>
    <a href="/#leaderboard">Leaderboard</a>

    {isLoggedIn && (
        <button
            className="nav-link-btn"
            onClick={() => navigate("/submissions")}
        >
            Submissions
        </button>
    )}
</div>

            <div className="nav-buttons">

                {isLoggedIn ? (
                    <>
                        <button
                            className="login-btn"
                            onClick={() => navigate("/profile")}
                        >
                            Profile
                        </button>

                        <button
                            className="signup-btn"
                            onClick={handleLogout}
                        >
                            Logout
                        </button>
                    </>
                ) : (
                    <button
                        className="login-btn"
                        onClick={() => navigate("/login")}
                    >
                        Login
                    </button>
                )}

            </div>

        </nav>
    );
}

export default Navbar;
