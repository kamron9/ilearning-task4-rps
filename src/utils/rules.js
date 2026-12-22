export const DEFAULT_MOVES = ['Rock', 'Paper', 'Scissors'];

export function getOutcome(playerIndex, computerIndex, movesCount) {
    const distance = (playerIndex - computerIndex + movesCount) % movesCount;
    if (distance === 0) {
        return 'draw';
    }
    return distance <= (movesCount - 1) / 2 ? 'win' : 'lose';
}

export function getBeatenMoves(moves, index) {
    const half = (moves.length - 1) / 2;
    const result = [];
    for (let step = 1; step <= half; step++) {
        result.push(moves[(index - step + moves.length) % moves.length]);
    }
    return result;
}
