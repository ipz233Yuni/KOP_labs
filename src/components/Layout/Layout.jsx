import React from 'react';
import './Layout.scss';

const Layout = ({ children, title }) => {
    return (
        <div className="layout-container">
            <header className="layout-header">
                <h1>Maze Runner</h1>
            </header>
            <main className="layout-content">
                {title && <h2 className="page-title">{title}</h2>}
                {children}
            </main>
            <footer className="layout-footer">
                © 2025 Maze Game Variant 16
            </footer>
        </div>
    );
};

export default Layout;