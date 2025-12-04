import React from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout/Layout';
import SettingsForm from '../components/SettingsForm/SettingsForm';
import Button from '../components/Button/Button';

const StartPage = () => {
    const navigate = useNavigate();

    const handleStart = (formData) => {
        navigate(`/game/${formData.username}`);
    };

    return (
        <Layout title="Налаштування гри">
            <div className="start-content">
                <SettingsForm onStart={handleStart} />

                {/* Додаємо кнопку переходу на таблицю */}
                <div style={{ marginTop: '20px', textAlign: 'center' }}>
                    <Button onClick={() => navigate('/leaderboard')} variant="secondary">
                        Таблиця лідерів
                    </Button>
                </div>
            </div>
        </Layout>
    );
};

export default StartPage;