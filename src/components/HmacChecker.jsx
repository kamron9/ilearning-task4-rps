import { useState } from 'react';
import { calculateHmac } from '../utils/crypto.js';

function HmacChecker({ initialKey, initialMove, expectedHmac }) {
    const [key, setKey] = useState(initialKey);
    const [move, setMove] = useState(initialMove);
    const [checkedHmac, setCheckedHmac] = useState('');
    async function handleSubmit(event) {
        event.preventDefault();
        setCheckedHmac(await calculateHmac(key.trim(), move));
    }
    const isMatch = checkedHmac === expectedHmac;
    return (
        <div className="card game-card">
            <div className="card-body">
                <h5 className="card-title">Check that the computer played fair</h5>
                <p className="text-secondary small">
                    HMAC-SHA256 of the computer move, the key is in hex. You can also check it with any online HMAC calculator.
                </p>
                <form onSubmit={handleSubmit}>
                    <div className="mb-2">
                        <label className="form-label" htmlFor="check-key">Key</label>
                        <input
                            id="check-key"
                            className="form-control font-monospace"
                            value={key}
                            onChange={(event) => setKey(event.target.value)}
                        />
                    </div>
                    <div className="mb-3">
                        <label className="form-label" htmlFor="check-move">Move</label>
                        <input
                            id="check-move"
                            className="form-control"
                            value={move}
                            onChange={(event) => setMove(event.target.value)}
                        />
                    </div>
                    <button type="submit" className="btn btn-outline-warning">Calculate HMAC</button>
                </form>
                {checkedHmac && (
                    <div className={`alert mt-3 mb-0 ${isMatch ? 'alert-success' : 'alert-danger'}`}>
                        <code className="d-block text-break">{checkedHmac}</code>
                        {isMatch ? 'Matches the HMAC shown before your move.' : 'Does not match the HMAC shown before your move.'}
                    </div>
                )}
            </div>
        </div>
    );
}

export default HmacChecker;
