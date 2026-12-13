import "./Navbar.css";
function Navbar() {
    return (
        <nav className="navbar">

            <div className="logo">
                CodeArena<span>.</span>
            </div>

            <div className="nav-links">
                <a href="#home">Home</a>
                <a href="#problems">Problems</a>
                <a href="#contests">Contests</a>
                <a href="#leaderboard">Leaderboard</a>
            </div>

            <div className="nav-buttons">
                <button className="login-btn">Login</button>
                <button className="signup-btn">Sign Up</button>
            </div>

        </nav>
    );
}

export default Navbar;
