import { useState } from 'react';
import Header from './components/Header.jsx';
import GameView from './components/GameView.jsx';
import SettingsView from './components/SettingsView.jsx';
import { DEFAULT_MOVES } from './utils/rules.js';

function App() {
    const [moves, setMoves] = useState(DEFAULT_MOVES);
    const [view, setView] = useState('game');
    function handleSave(newMoves) {
        setMoves(newMoves);
        setView('game');
    }
    return (
        <>
            <Header view={view} onChangeView={setView} />
            <main className="container py-4">
                {view === 'game' ? (
                    <GameView moves={moves} />
                ) : (
                    <SettingsView moves={moves} onSave={handleSave} onCancel={() => setView('game')} />
                )}
            </main>
        </>
    );
}

export default App;
