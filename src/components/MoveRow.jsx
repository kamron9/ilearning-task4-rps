function MoveRow({ name, beats, canRemove, isDragged, onChange, onRemove, onDragStart, onDragEnd, onDrop }) {
    return (
        <li
            className={`list-group-item d-flex align-items-center gap-2 move-row ${isDragged ? 'opacity-50' : ''}`}
            draggable
            onDragStart={onDragStart}
            onDragEnd={onDragEnd}
            onDragOver={(event) => event.preventDefault()}
            onDrop={onDrop}
        >
            <span className="drag-handle text-secondary" title="Drag to reorder">&#9776;</span>
            <div className="flex-grow-1">
                <input
                    className="form-control"
                    value={name}
                    onChange={(event) => onChange(event.target.value)}
                />
                {beats.length > 0 && (
                    <small className="text-secondary">Beats: {beats.join(', ')}</small>
                )}
            </div>
            <button className="btn btn-outline-danger btn-sm" disabled={!canRemove} onClick={onRemove}>
                Remove
            </button>
        </li>
    );
}

export default MoveRow;
