import React, { useState } from 'react';
import StartPage from './pages/StartPage.jsx';
import GamePage from './pages/GamePage.jsx';
import './App.scss';

function App() {
    const [gameState, setGameState] = useState('start');
    const [settings, setSettings] = useState(null);

    const handleStartGame = (gameSettings) => {
        setSettings(gameSettings);
        setGameState('playing');
    };

    const handleExit = () => {
        setGameState('start');
    };

    const [gameId, setGameId] = useState(0);
    const handleRestart = () => {
        setGameId(prev => prev + 1);
    };

    return (
        <div className="app">
            {gameState === 'start' && (
                <StartPage onStart={handleStartGame} />
            )}

            {gameState === 'playing' && (
                <GamePage
                    key={gameId}
                    settings={settings}
                    onRestart={handleRestart}
                    onExit={handleExit}
                />
            )}

        </div>
    );
}

export default App;