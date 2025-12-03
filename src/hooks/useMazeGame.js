import { useState, useCallback, useEffect } from 'react';

const INITIAL_LEVEL = [
    [2, 0, 1, 0, 0, 0, 1, 0],
    [0, 0, 1, 0, 1, 0, 0, 0],
    [1, 0, 0, 0, 1, 1, 1, 0],
    [0, 0, 1, 0, 0, 0, 1, 0],
    [0, 1, 1, 1, 1, 0, 1, 0],
    [0, 0, 0, 0, 0, 0, 1, 3],
];

export const useMazeGame = (onFinish) => {
    const [mazeGrid] = useState(INITIAL_LEVEL);

    const [playerPos, setPlayerPos] = useState({ x: 0, y: 0 });

    const [steps, setSteps] = useState(0);

    const move = useCallback((dx, dy) => {
        setPlayerPos((prev) => {
            const newX = prev.x + dx;
            const newY = prev.y + dy;

            if (
                newY < 0 || newY >= mazeGrid.length ||
                newX < 0 || newX >= mazeGrid[0].length
            ) {
                return prev;
            }

            if (mazeGrid[newY][newX] === 1) {
                return prev;
            }

            if (mazeGrid[newY][newX] === 3) {
                setTimeout(() => onFinish(true), 200);
            }

            setSteps(s => s + 1);
            return { x: newX, y: newY };
        });
    }, [mazeGrid, onFinish]);

    const handleKeyDown = useCallback((e) => {
        if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].indexOf(e.code) > -1) {
            e.preventDefault();
        }

        switch (e.key) {
            case 'ArrowUp': move(0, -1); break;
            case 'ArrowDown': move(0, 1); break;
            case 'ArrowLeft': move(-1, 0); break;
            case 'ArrowRight': move(1, 0); break;
            default: break;
        }
    }, [move]);

    useEffect(() => {
        window.addEventListener('keydown', handleKeyDown);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [handleKeyDown]);

    return {
        mazeGrid,
        playerPos,
        steps
    };
};