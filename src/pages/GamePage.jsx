import React, { useState } from 'react';
import Layout from '../components/Layout/Layout.jsx';
import MazeBoard from '../components/MazeBoard/MazeBoard.jsx';
import Button from '../components/Button/Button.jsx';
import Modal from '../components/Modal/Modal.jsx';
import { useMazeGame } from '../hooks/useMazeGame.js';

const GamePage = ({ settings, onRestart, onExit }) => {
    const [showModal, setShowModal] = useState(false);

    const handleWin = () => {
        setShowModal(true);
    };

    const { mazeGrid, playerPos, steps } = useMazeGame(settings.difficulty, handleWin);

    return (
        <Layout title={`Грає: ${settings.username}`}>
            <div className="game-info" style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                <span>Складність: {settings.difficulty}</span>
                <span>Кроків: {steps}</span>
            </div>

            <MazeBoard mazeGrid={mazeGrid} playerPos={playerPos} />

            <div className="game-actions">
                <Button onClick={onExit} variant="danger">Вийти в меню</Button>
            </div>

            <Modal isOpen={showModal} onClose={() => setShowModal(false)}>
                <h2 style={{ color: 'green' }}>🎉 Перемога!</h2>
                <p>Вітаємо, <b>{settings.username}</b>!</p>
                <p>Ви пройшли рівень за <b>{steps}</b> кроків.</p>

                <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginTop: '20px' }}>
                    <Button onClick={() => {
                        setShowModal(false);
                        onRestart();
                    }}>Грати знову</Button>

                    <Button onClick={onExit} variant="secondary">В меню</Button>
                </div>
            </Modal>
        </Layout>
    );
};

export default GamePage;