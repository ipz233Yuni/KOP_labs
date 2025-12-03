import React from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout/Layout';
import SettingsForm from '../components/SettingsForm/SettingsForm';

const StartPage = () => {
    const navigate = useNavigate();

    const handleStart = (formData) => {
        navigate(`/game/${formData.username}`, {
            state: { difficulty: formData.difficulty }
        });
    };

    return (
        <Layout title="Налаштування гри">
            <div className="start-content">
                <p>Налаштуйте параметри перед початком пригоди:</p>
                <SettingsForm onStart={handleStart} />
            </div>
        </Layout>
    );
};

export default StartPage;