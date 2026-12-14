
import "./ProblemCard.css";

function ProblemCard(props) {
    return (
        <div className="problem-card">

            <div className="problem-info">
                <h3>{props.title}</h3>
                <p>{props.topic}</p>
            </div>

            <div className="problem-details">
                <span className={props.difficulty.toLowerCase()}>
                    {props.difficulty}
                </span>

                <span>
                    Acceptance: {props.acceptance}%
                </span>
            </div>

            <button
    className="solve-btn"
    onClick={props.onClick}
>
    Solve Problem
</button>

        </div>
    );
}

export default ProblemCard;
