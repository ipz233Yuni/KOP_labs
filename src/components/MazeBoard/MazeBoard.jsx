import React from 'react';
import './MazeBoard.scss';

const MazeBoard = ({ mazeGrid, playerPos }) => {
    return (
        <div className="maze-board">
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
                                {}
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