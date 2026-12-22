function MoveButton({ title, isSelected, disabled, onClick }) {
    return (
        <button
            className={`btn btn-lg move-button ${isSelected ? 'btn-warning' : 'btn-outline-light'}`}
            disabled={disabled}
            onClick={onClick}
        >
            {title}
        </button>
    );
}

export default MoveButton;
