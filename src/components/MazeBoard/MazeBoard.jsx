import React from 'react';
import './MazeBoard.scss';

const MazeBoard = () => {
    return (
        <div className="maze-board-placeholder">
            <p>Ігрове поле (Лабіринт)</p>
            {/* Імітація сітки для візуалізації */}
            <div className="placeholder-grid">
                {[...Array(9)].map((_, i) => (
                    <div key={i} className="cell"></div>
                ))}
            </div>
        </div>
    );
};

export default MazeBoard;