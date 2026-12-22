import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

function MoveRow({ id, name, beats, onChange, onRemove }) {
    const { listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id });
    const style = {
        transform: CSS.Translate.toString(transform),
        transition,
    };
    return (
        <li
            ref={setNodeRef}
            style={style}
            className={`list-group-item d-flex align-items-center gap-2 move-row ${isDragging ? 'is-dragging' : ''}`}
            {...listeners}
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
            <button className="btn btn-outline-danger btn-sm" onClick={onRemove}>
                Remove
            </button>
        </li>
    );
}

export default MoveRow;
