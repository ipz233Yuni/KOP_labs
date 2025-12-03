import React from 'react';
import Layout from '../components/Layout/Layout.jsx';
import SettingsForm from '../components/SettingsForm/SettingsForm.jsx';

const StartPage = ({ onStart }) => {
    return (
        <Layout title="Налаштування гри">
            <div className="start-content">
                <p>Налаштуйте параметри перед початком пригоди:</p>
                <SettingsForm onStart={onStart} />
            </div>
        </Layout>
    );
};

export default StartPage;