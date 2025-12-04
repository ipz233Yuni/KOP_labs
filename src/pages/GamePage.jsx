import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Layout from '../components/Layout/Layout';
import MazeBoard from '../components/MazeBoard/MazeBoard';
import Button from '../components/Button/Button';
import Modal from '../components/Modal/Modal';
import { useMazeGame } from '../hooks/useMazeGame';
import { useStore } from '../store/useStore';

const GamePage = () => {
    const { username } = useParams();
    const navigate = useNavigate();

    const difficulty = useStore((state) => state.settings.difficulty);
    const addScore = useStore((state) => state.addScore);

    const [showModal, setShowModal] = useState(false);
    const [gameId, setGameId] = useState(0);

    const handleWin = (finalSteps) => {
        addScore({
            username: username,
            difficulty: difficulty,
            steps: finalSteps,
            date: new Date().toLocaleDateString()
        });
        setShowModal(true);
    };

    const { mazeGrid, playerPos, steps } = useMazeGame(difficulty, handleWin);

    const handleExit = () => {
        navigate('/');
    };

    const handleRestart = () => {
        setShowModal(false);
        setGameId(prev => prev + 1);
    };

    const handleGoToLeaderboard = () => {
        navigate('/leaderboard');
    };

    return (
        <Layout title={`Грає: ${username}`}>
            <div className="game-info" style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                <span>Складність: {difficulty}</span>
                <span>Кроків: {steps}</span>
            </div>

            <MazeBoard key={gameId} mazeGrid={mazeGrid} playerPos={playerPos} />

            <div className="game-actions">
                <Button onClick={handleExit} variant="danger">Вийти в меню</Button>
            </div>

            <Modal isOpen={showModal} onClose={() => setShowModal(false)}>
                <h2 style={{ color: '#4ade80' }}>Перемога!</h2>
                <p>Вітаємо, <b>{username}</b>!</p>
                <p>Ви пройшли рівень за <b>{steps}</b> кроків.</p>

                <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginTop: '20px', flexWrap: 'wrap' }}>
                    <Button onClick={handleRestart}>Ще раз</Button>
                    <Button onClick={handleGoToLeaderboard} variant="secondary">Рекорди</Button>
                    <Button onClick={handleExit} variant="danger">Вийти</Button>
                </div>
            </Modal>
        </Layout>
    );
};

export default GamePage;