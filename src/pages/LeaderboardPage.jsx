import React from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout/Layout';
import Button from '../components/Button/Button';
import { useStore } from '../store/useStore';
import styles from './LeaderboardPage.module.scss';

const LeaderboardPage = () => {
    const navigate = useNavigate();
    // Дістаємо дані зі стору
    const leaderboard = useStore((state) => state.leaderboard);
    const clearLeaderboard = useStore((state) => state.clearLeaderboard);

    return (
        <Layout title="Зала Слави">
            <div className={styles.container}>
                {leaderboard.length === 0 ? (
                    <p className={styles.empty}>Поки що тут порожньо. Стань першим!</p>
                ) : (
                    <ul className={styles.list}>
                        {leaderboard.map((entry, index) => (
                            <li key={index} className={styles.item}>
                                <span className={styles.rank}>#{index + 1}</span>
                                <div className={styles.info}>
                                    <span className={styles.name}>{entry.username}</span>
                                    <span className={styles.details}>
                    {entry.difficulty} • {entry.date}
                  </span>
                                </div>
                                <span className={styles.score}>{entry.steps} кроків</span>
                            </li>
                        ))}
                    </ul>
                )}

                <div className={styles.actions}>
                    <Button onClick={() => navigate('/')} variant="primary">На Головну</Button>
                    {leaderboard.length > 0 && (
                        <Button onClick={clearLeaderboard} variant="danger">Очистити</Button>
                    )}
                </div>
            </div>
        </Layout>
    );
};

export default LeaderboardPage;