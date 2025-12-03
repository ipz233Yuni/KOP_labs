import React from 'react';
import styles from './MazeBoard.module.scss';

const MazeBoard = ({ mazeGrid, playerPos }) => {
    if (!mazeGrid || mazeGrid.length === 0) {
        return <div className={styles['maze-board']}>Завантаження...</div>;
    }

    const isLargeGrid = mazeGrid.length > 10;

    const boardClasses = `${styles['maze-board']} ${isLargeGrid ? styles.dense : ''}`;

    return (
        <div className={boardClasses}>
            {mazeGrid.map((row, rowIndex) => (
                <div key={rowIndex} className={styles['maze-row']}>
                    {row.map((cellType, colIndex) => {
                        const isPlayerHere = playerPos.x === colIndex && playerPos.y === rowIndex;

                        let cellClasses = [styles.cell];

                        if (cellType === 1) cellClasses.push(styles.wall);
                        if (cellType === 2) cellClasses.push(styles.start);
                        if (cellType === 3) cellClasses.push(styles.finish);

                        return (
                            <div key={colIndex} className={cellClasses.join(' ')}>
                                {isPlayerHere && <div className={styles.player}>🏃‍♂️</div>}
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