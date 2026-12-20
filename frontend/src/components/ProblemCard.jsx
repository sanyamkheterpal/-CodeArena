
import "./ProblemCard.css";

function ProblemCard(props) {
    return (
        <div className="problem-card">

            <div className="problem-info">
                <h3>{props.title}</h3>
            </div>

            <div className="problem-details">
                <span className={props.difficulty.toLowerCase()}>
                    {props.difficulty}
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
