import React from 'react';
import Layout from '../components/Layout/Layout';
import Button from '../components/Button/Button';

const ResultPage = ({ isWin, onRestart }) => {
    return (
        <Layout title="Результат гри">
            <div className="result-content">
                {isWin ? (
                    <div style={{ color: '#28a745', marginBottom: '20px' }}>
                        <h2>Вітаємо!</h2>
                        <p>Ви успішно пройшли лабіринт.</p>
                    </div>
                ) : (
                    <div style={{ color: '#dc3545', marginBottom: '20px' }}>
                        <h2>Ой леле!</h2>
                        <p>Ви зайшли в глухий кут.</p>
                    </div>
                )}

                <Button onClick={onRestart} variant="primary">Спробувати ще раз</Button>
            </div>
        </Layout>
    );
};

export default ResultPage;