import React from 'react';
import './MazeBoard.scss';

const MazeBoard = ({ mazeGrid, playerPos }) => {
    if (!mazeGrid || mazeGrid.length === 0) {
        return <div className="maze-board">Завантаження...</div>;
    }

    // Перевіряємо розмір: якщо більше 10, то це "великий" рівень
    const isLargeGrid = mazeGrid.length > 10;

    return (
        // Додаємо клас 'dense', якщо сітка велика
        <div className={`maze-board ${isLargeGrid ? 'dense' : ''}`}>
            {mazeGrid.map((row, rowIndex) => (
                <div key={rowIndex} className="maze-row">
                    {row.map((cellType, colIndex) => {
                        const isPlayerHere = playerPos.x === colIndex && playerPos.y === rowIndex;

                        let cellClass = 'cell';
                        if (cellType === 1) cellClass += ' wall';
                        if (cellType === 2) cellClass += ' start';
                        if (cellType === 3) cellClass += ' finish';

                        return (
                            <div key={colIndex} className={cellClass}>
                                {isPlayerHere && <div className="player">🏃‍♂️</div>}
                                {cellType === 3 && !isPlayerHere && '🏁'}
                            </div>
                        );
                    })}
                </div>
            ))}
        </div>
    );
};

export default MazeBoard;