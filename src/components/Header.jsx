function Header({ view, onChangeView }) {
    return (
        <nav className="navbar bg-body-tertiary border-bottom">
            <div className="container">
                <span className="navbar-brand fw-bold game-title">Rock Paper Scissors</span>
                <div className="btn-group">
                    <button
                        className={`btn ${view === 'game' ? 'btn-warning' : 'btn-outline-warning'}`}
                        onClick={() => onChangeView('game')}
                    >
                        Play
                    </button>
                    <button
                        className={`btn ${view === 'settings' ? 'btn-warning' : 'btn-outline-warning'}`}
                        onClick={() => onChangeView('settings')}
                    >
                        Settings
                    </button>
                </div>
            </div>
        </nav>
    );
}

export default Header;
