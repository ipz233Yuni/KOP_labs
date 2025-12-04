import { useState, useCallback, useEffect } from 'react';
const getGridSize = (difficulty) => {
    switch (difficulty) {
        case 'easy': return 9;
        case 'hard': return 21;
        case 'medium': default: return 15;
    }
};

const generateLevel = (size) => {
    const grid = [];
    for (let y = 0; y < size; y++) {
        const row = Array(size).fill(1);
        grid.push(row);
    }

    const getValidNeighbors = (x, y) => {
        const neighbors = [];
        const directions = [
            { dx: 0, dy: -2, wx: 0, wy: -1 },
            { dx: 0, dy: 2, wx: 0, wy: 1 },
            { dx: -2, dy: 0, wx: -1, wy: 0 },
            { dx: 2, dy: 0, wx: 1, wy: 0 }
        ];

        directions.forEach(dir => {
            const nextX = x + dir.dx;
            const nextY = y + dir.dy;
            if (nextX > 0 && nextX < size - 1 && nextY > 0 && nextY < size - 1 && grid[nextY][nextX] === 1) {
                neighbors.push(dir);
            }
        });
        return neighbors;
    };

    let currentX = 1;
    let currentY = 1;
    grid[currentY][currentX] = 0;
    const stack = [{ x: currentX, y: currentY }];

    while (stack.length > 0) {
        const current = stack[stack.length - 1];
        const neighbors = getValidNeighbors(current.x, current.y);

        if (neighbors.length > 0) {
            const randomDir = neighbors[Math.floor(Math.random() * neighbors.length)];
            const wallX = current.x + randomDir.wx;
            const wallY = current.y + randomDir.wy;
            const nextX = current.x + randomDir.dx;
            const nextY = current.y + randomDir.dy;

            grid[wallY][wallX] = 0;
            grid[nextY][nextX] = 0;
            stack.push({ x: nextX, y: nextY });
        } else {
            stack.pop();
        }
    }

    grid[1][1] = 2;
    grid[size - 2][size - 2] = 3;

    return grid;
};

export const useMazeGame = (difficulty = 'medium', onWin) => {
    const [mazeGrid, setMazeGrid] = useState(() => {
        const size = getGridSize(difficulty);
        return generateLevel(size);
    });

    const [playerPos, setPlayerPos] = useState({ x: 1, y: 1 });
    const [steps, setSteps] = useState(0);
    const [finished, setFinished] = useState(false);

    useEffect(() => {
        const size = getGridSize(difficulty);
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setMazeGrid(generateLevel(size));
        setPlayerPos({ x: 1, y: 1 });
        setSteps(0);
        setFinished(false);
    }, [difficulty]);

    const move = useCallback((dx, dy) => {
        if (finished) return;

        const newX = playerPos.x + dx;
        const newY = playerPos.y + dy;

        if (!mazeGrid || !mazeGrid.length) return;

        if (
            newY < 0 || newY >= mazeGrid.length ||
            newX < 0 || newX >= mazeGrid[0].length ||
            mazeGrid[newY][newX] === 1
        ) {
            return;
        }

        const nextSteps = steps + 1;

        if (mazeGrid[newY][newX] === 3) {
            setFinished(true);
            if (onWin) onWin(nextSteps);
        }

        setPlayerPos({ x: newX, y: newY });
        setSteps(nextSteps);

    }, [mazeGrid, finished, onWin, playerPos, steps]);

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
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [handleKeyDown]);

    return { mazeGrid, playerPos, steps, finished };
};