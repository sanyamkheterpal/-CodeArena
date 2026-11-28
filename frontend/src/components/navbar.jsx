
import "./Navbar.css";

function Navbar() {
    return (
        <nav className="navbar">

            {/* Website Logo */}
            <div className="navbar-brand">
                CodeArena
            </div>

            {/* Navigation Links */}
            <div className="navbar-links">
                <a href="/">Home</a>
                <a href="/problems">Problems</a>
                <a href="/contests">Contests</a>
                <a href="/leaderboard">Leaderboard</a>
            </div>

            {/* Authentication Buttons */}
            <div className="navbar-actions">
                <button className="login-btn">Login</button>
                <button className="register-btn">Register</button>
            </div>

        </nav>
    );
}

export default Navbar;
