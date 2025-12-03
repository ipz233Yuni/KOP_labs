import React from 'react';
import Layout from '../components/Layout/Layout';
import Button from '../components/Button/Button';

const StartPage = ({ onStart }) => {
    return (
        <Layout title="Головне меню">
            <div className="start-content">
                <p>
                    Ласкаво просимо у гру <strong>Maze Runner</strong>! <br />
                    Ваша мета — знайти вихід, уникаючи тупиків.
                </p>
                <div style={{ marginTop: '20px' }}>
                    <Button onClick={onStart} variant="primary">Почати гру</Button>
                </div>
            </div>
        </Layout>
    );
};

export default StartPage;