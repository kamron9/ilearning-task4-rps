const OUTCOME_TEXT = {
    win: { text: 'You win!', className: 'text-success' },
    lose: { text: 'You lose!', className: 'text-danger' },
    draw: { text: 'Draw!', className: 'text-info' },
};

function RoundResult({ playerMove, computerMove, outcome, hmacKey, onPlayAgain }) {
    const { text, className } = OUTCOME_TEXT[outcome];
    return (
        <div className="card game-card mb-4 text-center">
            <div className="card-body">
                <h2 className={`display-6 fw-bold ${className}`}>{text}</h2>
                <p className="fs-5 mb-3">
                    Your move: <strong>{playerMove}</strong>
                    <span className="mx-3 text-secondary">vs</span>
                    Computer move: <strong>{computerMove}</strong>
                </p>
                <p className="text-secondary mb-1">HMAC key:</p>
                <code className="d-block text-break mb-3">{hmacKey}</code>
                <button className="btn btn-warning btn-lg" onClick={onPlayAgain}>
                    Play again
                </button>
            </div>
        </div>
    );
}

export default RoundResult;
