import React from 'react';
import Layout from '../components/Layout/Layout';
import MazeBoard from '../components/MazeBoard/MazeBoard';
import Button from '../components/Button/Button';

const GamePage = ({ onFinish }) => {
    return (
        <Layout title="Рівень 1">
            <div className="game-info" style={{ display: 'flex', justifyContent: 'space-around', marginBottom: '1rem', fontWeight: 'bold' }}>
                <span>Час: 00:00</span>
                <span>Кроків: 0</span>
            </div>

            <MazeBoard />

            <div className="game-actions">
                <p style={{ fontSize: '0.9rem', color: '#666' }}>
                    (Тут буде керування стрілками клавіатури)
                </p>
                <hr style={{ margin: '15px 0', border: 'none', borderTop: '1px solid #eee' }} />

                {/* Кнопки для тестування переходів */}
                <Button onClick={() => onFinish(true)} variant="secondary">
                    Дійти до виходу
                </Button>
                <Button onClick={() => onFinish(false)} variant="danger">
                    Потрапити в пастку
                </Button>
            </div>
        </Layout>
    );
};

export default GamePage;