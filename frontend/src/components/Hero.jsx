
import "./Hero.css";

function Hero() {
    return (
        <section className="hero">

            <div className="hero-content">

                <h1>
                    Master Coding.
                    <br />
                    <span>Compete. Conquer.</span>
                </h1>

                <p>
                    Sharpen your programming skills,
                    solve challenging problems and
                    compete with developers worldwide.
                </p>

                <div className="hero-buttons">
                    <button className="start-btn">
                        Start Solving
                    </button>

                    <button className="explore-btn">
                        Explore Problems
                    </button>
                </div>

            </div>

            <div className="hero-visual">
                <div className="code-box">
                    <p>// Welcome to CodeArena</p>
                    <p>int main() {'{'}</p>
                    <p>&nbsp;&nbsp;cout {"<<"} "Hello World";</p>
                    <p>&nbsp;&nbsp;return 0;</p>
                    <p>{'}'}</p>
                </div>
            </div>

        </section>
    );
}

export default Hero;
