import { useState } from 'react';
import { DndContext, MouseSensor, TouchSensor, closestCenter, useSensor, useSensors } from '@dnd-kit/core';
import { SortableContext, arrayMove, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { restrictToParentElement, restrictToVerticalAxis } from '@dnd-kit/modifiers';
import MoveRow from './MoveRow.jsx';
import { createMoveName } from '../utils/names.js';
import { getBeatenMoves } from '../utils/rules.js';

let nextId = 1;

function createItem(name) {
    return { id: nextId++, name };
}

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
    const [items, setItems] = useState(() => moves.map(createItem));
    const sensors = useSensors(
        useSensor(MouseSensor, { activationConstraint: { distance: 8 } }),
        useSensor(TouchSensor, { activationConstraint: { delay: 200, tolerance: 8 } }),
    );
    const names = items.map((item) => item.name);
    const error = findError(names);
    function addMove() {
        setItems([...items, createItem(createMoveName(names))]);
    }
    function removeMove(id) {
        setItems(items.filter((item) => item.id !== id));
    }
    function renameMove(id, value) {
        setItems(items.map((item) => (item.id === id ? { ...item, name: value } : item)));
    }
    function handleDragEnd({ active, over }) {
        if (!over || active.id === over.id) {
            return;
        }
        const oldIndex = items.findIndex((item) => item.id === active.id);
        const newIndex = items.findIndex((item) => item.id === over.id);
        setItems(arrayMove(items, oldIndex, newIndex));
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
                        <DndContext
                            sensors={sensors}
                            collisionDetection={closestCenter}
                            modifiers={[restrictToVerticalAxis, restrictToParentElement]}
                            onDragEnd={handleDragEnd}
                        >
                            <SortableContext items={items} strategy={verticalListSortingStrategy}>
                                <ul className="list-group mb-3">
                                    {items.map((item, index) => (
                                        <MoveRow
                                            key={item.id}
                                            id={item.id}
                                            name={item.name}
                                            beats={error ? [] : getBeatenMoves(names, index)}
                                            onChange={(value) => renameMove(item.id, value)}
                                            onRemove={() => removeMove(item.id)}
                                        />
                                    ))}
                                </ul>
                            </SortableContext>
                        </DndContext>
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
