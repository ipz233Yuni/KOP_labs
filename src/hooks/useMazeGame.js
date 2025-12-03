import { useState, useCallback, useEffect } from 'react';

// === НОВІ Допоміжні функції генерації ===

// Алгоритм вимагає непарних розмірів сітки для гарного вигляду
const getGridSize = (difficulty) => {
    switch (difficulty) {
        case 'easy': return 9; // Непарне
        case 'hard': return 21; // Непарне
        case 'medium': default: return 15; // Непарне
    }
};

const generateLevel = (size) => {
    // 1. Заповнюємо всю сітку суцільними стінами (1)
    const grid = Array(size).fill(0).map(() => Array(size).fill(1));

    // Функція для пошуку сусідів через одну клітинку (для прорубування стін)
    const getValidNeighbors = (x, y) => {
        const neighbors = [];
        // Напрямки: dx/dy - куди стрибаємо, wx/wy - де стіна між ними
        const directions = [
            { dx: 0, dy: -2, wx: 0, wy: -1 }, // Вгору
            { dx: 0, dy: 2, wx: 0, wy: 1 },   // Вниз
            { dx: -2, dy: 0, wx: -1, wy: 0 }, // Вліво
            { dx: 2, dy: 0, wx: 1, wy: 0 }    // Вправо
        ];

        directions.forEach(dir => {
            const nextX = x + dir.dx;
            const nextY = y + dir.dy;
            // Перевіряємо, чи ми в межах сітки і чи там стіна
            if (nextX > 0 && nextX < size - 1 && nextY > 0 && nextY < size - 1 && grid[nextY][nextX] === 1) {
                neighbors.push(dir);
            }
        });
        return neighbors;
    };

    // 2. Починаємо прорубувати шлях з точки (1,1)
    let currentX = 1;
    let currentY = 1;
    grid[currentY][currentX] = 0; // Робимо стартову точку проходом
    const stack = [{ x: currentX, y: currentY }]; // Стек для бектрекінгу

    // 3. Головний цикл генерації
    while (stack.length > 0) {
        // Беремо поточну клітинку (не видаляючи зі стеку)
        const current = stack[stack.length - 1];
        // Шукаємо доступних сусідів
        const neighbors = getValidNeighbors(current.x, current.y);

        if (neighbors.length > 0) {
            // Обираємо випадкового сусіда
            const randomDir = neighbors[Math.floor(Math.random() * neighbors.length)];

            // Координати стіни між клітинками
            const wallX = current.x + randomDir.wx;
            const wallY = current.y + randomDir.wy;
            // Координати нової клітинки
            const nextX = current.x + randomDir.dx;
            const nextY = current.y + randomDir.dy;

            // Прорубуємо стіну і нову клітинку
            grid[wallY][wallX] = 0;
            grid[nextY][nextX] = 0;

            // Додаємо нову клітинку в стек, щоб рухатися з неї далі
            stack.push({ x: nextX, y: nextY });
        } else {
            // Якщо сусідів немає (тупик), повертаємося назад
            stack.pop();
        }
    }

    // 4. Ставимо Старт (2) і Фініш (3)
    grid[1][1] = 2;
    // Фініш ставимо у протилежний кут (він завжди буде відкритим при непарних розмірах)
    grid[size - 2][size - 2] = 3;

    return grid;
};


// === Хук (майже без змін, тільки використовує нові функції) ===
export const useMazeGame = (difficulty = 'medium', onWin) => {
    // Lazy initialization
    const [mazeGrid, setMazeGrid] = useState(() => {
        const size = getGridSize(difficulty);
        return generateLevel(size);
    });

    const [playerPos, setPlayerPos] = useState({ x: 1, y: 1 });
    const [steps, setSteps] = useState(0);
    const [finished, setFinished] = useState(false);

    useEffect(() => {
        const size = getGridSize(difficulty);
        setMazeGrid(generateLevel(size));
        setPlayerPos({ x: 1, y: 1 });
        setSteps(0);
        setFinished(false);
    }, [difficulty]);

    const move = useCallback((dx, dy) => {
        if (finished) return;

        setPlayerPos((prev) => {
            const newX = prev.x + dx;
            const newY = prev.y + dy;

            if (!mazeGrid || !mazeGrid.length) return prev;

            if (
                newY < 0 || newY >= mazeGrid.length ||
                newX < 0 || newX >= mazeGrid[0].length ||
                mazeGrid[newY][newX] === 1
            ) {
                return prev;
            }

            if (mazeGrid[newY][newX] === 3) {
                setFinished(true);
                if (onWin) onWin();
            }

            setSteps(s => s + 1);
            return { x: newX, y: newY };
        });
    }, [mazeGrid, finished, onWin]);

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