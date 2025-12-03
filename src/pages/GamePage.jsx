import React, { useState } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import Layout from '../components/Layout/Layout';
import MazeBoard from '../components/MazeBoard/MazeBoard';
import Button from '../components/Button/Button';
import Modal from '../components/Modal/Modal';
import { useMazeGame } from '../hooks/useMazeGame';

const GamePage = () => {
    const { username } = useParams();
    const location = useLocation();
    const navigate = useNavigate();

    const difficulty = location.state?.difficulty || 'medium';

    const [showModal, setShowModal] = useState(false);

    const handleWin = () => {
        setShowModal(true);
    };

    const { mazeGrid, playerPos, steps } = useMazeGame(difficulty, handleWin);

    const handleExit = () => {
        navigate('/');
    };

    const [gameId, setGameId] = useState(0);
    const handleRestart = () => {
        setShowModal(false);
        setGameId(prev => prev + 1);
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
                <h2 style={{ color: 'green' }}>Перемога!</h2>
                <p>Вітаємо, <b>{username}</b>!</p>
                <p>Ви пройшли рівень за <b>{steps}</b> кроків.</p>

                <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginTop: '20px' }}>
                    <Button onClick={handleRestart}>Грати знову</Button>
                    <Button onClick={handleExit} variant="secondary">В меню</Button>
                </div>
            </Modal>
        </Layout>
    );
};

export default GamePage;