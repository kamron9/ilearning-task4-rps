import { useEffect, useState } from 'react';
import MoveButton from './MoveButton.jsx';
import RoundResult from './RoundResult.jsx';
import HmacChecker from './HmacChecker.jsx';
import { calculateHmac, generateKey, getRandomIndex } from '../utils/crypto.js';
import { getOutcome } from '../utils/rules.js';

async function createRound(moves) {
    const computerIndex = getRandomIndex(moves.length);
    const key = generateKey();
    const hmac = await calculateHmac(key, moves[computerIndex]);
    return { computerIndex, key, hmac, playerIndex: null };
}

function GameView({ moves }) {
    const [round, setRound] = useState(null);
    useEffect(() => {
        let ignore = false;
        createRound(moves).then((newRound) => {
            if (!ignore) {
                setRound(newRound);
            }
        });
        return () => {
            ignore = true;
        };
    }, [moves]);
    async function startNewRound() {
        setRound(null);
        setRound(await createRound(moves));
    }
    function selectMove(index) {
        setRound({ ...round, playerIndex: index });
    }
    if (!round) {
        return <p className="text-center text-secondary">Computer is thinking...</p>;
    }
    const isFinished = round.playerIndex !== null;
    return (
        <div className="row justify-content-center">
            <div className="col-lg-9">
                <div className="card game-card mb-4">
                    <div className="card-body">
                        <p className="text-secondary mb-1">The computer has already chosen its move. HMAC of that move:</p>
                        <code className="d-block text-break hmac-value">{round.hmac}</code>
                    </div>
                </div>
                <h5 className="mb-3">{isFinished ? 'Your move' : 'Choose your move'}</h5>
                <div className="moves-grid mb-4">
                    {moves.map((move, index) => (
                        <MoveButton
                            key={move}
                            title={move}
                            isSelected={round.playerIndex === index}
                            disabled={isFinished}
                            onClick={() => selectMove(index)}
                        />
                    ))}
                </div>
                {isFinished && (
                    <>
                        <RoundResult
                            playerMove={moves[round.playerIndex]}
                            computerMove={moves[round.computerIndex]}
                            outcome={getOutcome(round.playerIndex, round.computerIndex, moves.length)}
                            hmacKey={round.key}
                            onPlayAgain={startNewRound}
                        />
                        <HmacChecker initialKey={round.key} initialMove={moves[round.computerIndex]} expectedHmac={round.hmac} />
                    </>
                )}
            </div>
        </div>
    );
}

export default GameView;
