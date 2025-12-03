import React, { useState } from 'react';
import StartPage from './pages/StartPage';
import GamePage from './pages/GamePage';
import ResultPage from './pages/ResultPage';

// Глобальні стилі можна імпортувати тут, але ми їх винесли в компоненти.
// Можеш залишити цей файл без CSS імпорту, якщо App.scss пустий.

function App() {
    // Стани гри: 'start' | 'playing' | 'result'
    const [gameState, setGameState] = useState('start');
    const [isWin, setIsWin] = useState(false);

    // Функції перемикання
    const handleStartGame = () => {
        setGameState('playing');
    };

    const handleFinishGame = (winStatus) => {
        setIsWin(winStatus);
        setGameState('result');
    };

    const handleRestart = () => {
        setGameState('start');
    };

    return (
        <div className="app">
            {gameState === 'start' && (
                <StartPage onStart={handleStartGame} />
            )}

            {gameState === 'playing' && (
                <GamePage onFinish={handleFinishGame} />
            )}

            {gameState === 'result' && (
                <ResultPage isWin={isWin} onRestart={handleRestart} />
            )}
        </div>
    );
}

export default App;