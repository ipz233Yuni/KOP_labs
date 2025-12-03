import React from 'react';
import Layout from '../components/Layout/Layout';
import MazeBoard from '../components/MazeBoard/MazeBoard';
import Button from '../components/Button/Button';
import { useMazeGame } from '../hooks/useMazeGame';

const GamePage = ({ onFinish }) => {
    const { mazeGrid, playerPos, steps } = useMazeGame(onFinish);

    return (
        <Layout title="Рівень 1">
            <div className="game-info" style={{ display: 'flex', justifyContent: 'space-between', padding: '0 20px', fontWeight: 'bold' }}>
                <span>Кроків: {steps}</span>
                <span style={{ color: '#666' }}>Використовуйте стрілки ⬅️⬆️⬇️➡️</span>
            </div>

            {/* Компонент чистий, він просто малює те, що дає хук */}
            <MazeBoard mazeGrid={mazeGrid} playerPos={playerPos} />

            <div className="game-actions">
                <Button onClick={() => onFinish(false)} variant="danger">
                    Здатися
                </Button>
            </div>
        </Layout>
    );
};

export default GamePage;