import { useState } from 'react';
import MoveRow from './MoveRow.jsx';
import { createMoveName } from '../utils/names.js';
import { getBeatenMoves } from '../utils/rules.js';

function findError(names) {
    const trimmed = names.map((name) => name.trim());
    if (trimmed.length < 3 || trimmed.length % 2 === 0) {
        return 'The number of moves must be odd and at least 3.';
    }
    if (trimmed.some((name) => name === '')) {
        return 'Every move needs a title.';
    }
    if (new Set(trimmed.map((name) => name.toLowerCase())).size !== trimmed.length) {
        return 'Move titles must be unique.';
    }
    return '';
}

function SettingsView({ moves, onSave, onCancel }) {
    const [names, setNames] = useState(moves);
    const [dragIndex, setDragIndex] = useState(null);
    const error = findError(names);
    function addMove() {
        setNames([...names, createMoveName(names)]);
    }
    function removeMove(index) {
        setNames(names.filter((_, i) => i !== index));
    }
    function renameMove(index, value) {
        setNames(names.map((name, i) => (i === index ? value : name)));
    }
    function dropMove(targetIndex) {
        if (dragIndex === null || dragIndex === targetIndex) {
            return;
        }
        const reordered = [...names];
        const [moved] = reordered.splice(dragIndex, 1);
        reordered.splice(targetIndex, 0, moved);
        setNames(reordered);
        setDragIndex(null);
    }
    return (
        <div className="row justify-content-center">
            <div className="col-lg-8">
                <div className="card game-card">
                    <div className="card-body">
                        <h4 className="card-title">Moves</h4>
                        <p className="text-secondary small">
                            Drag moves to change the order. Each move beats the moves right above it (half of the others)
                            and loses to the moves below it. The list is a circle: the last move beats the first one.
                        </p>
                        <ul className="list-group mb-3">
                            {names.map((name, index) => (
                                <MoveRow
                                    key={index}
                                    name={name}
                                    beats={error ? [] : getBeatenMoves(names, index)}
                                    canRemove={names.length > 1}
                                    isDragged={dragIndex === index}
                                    onChange={(value) => renameMove(index, value)}
                                    onRemove={() => removeMove(index)}
                                    onDragStart={() => setDragIndex(index)}
                                    onDragEnd={() => setDragIndex(null)}
                                    onDrop={() => dropMove(index)}
                                />
                            ))}
                        </ul>
                        <button className="btn btn-outline-light mb-3" onClick={addMove}>
                            + Add move
                        </button>
                        {error && <div className="alert alert-warning py-2">{error}</div>}
                        <div className="d-flex gap-2 justify-content-end">
                            <button className="btn btn-outline-secondary" onClick={onCancel}>Cancel</button>
                            <button
                                className="btn btn-warning"
                                disabled={Boolean(error)}
                                onClick={() => onSave(names.map((name) => name.trim()))}
                            >
                                Save and play
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default SettingsView;
