import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import StartPage from './pages/StartPage';
import GamePage from './pages/GamePage';
import LeaderboardPage from './pages/LeaderboardPage';
import './App.scss';


function App() {
    return (
        <div className="app">
            <Routes>
                <Route path="/" element={<StartPage />} />
                <Route path="/leaderboard" element={<LeaderboardPage />} />
                <Route path="/game/:username" element={<GamePage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </div>
    );
}

export default App;