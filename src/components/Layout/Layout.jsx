import React from 'react';
import styles from './Layout.module.scss';

const Layout = ({ children, title }) => {
    return (
        <div className={styles['layout-container']}>
            <header className={styles['layout-header']}>
                <h1>Maze Runner</h1>
            </header>
            <main className={styles['layout-content']}>
                {title && <h2 className={styles['page-title']}>{title}</h2>}
                {children}
            </main>
            <footer className={styles['layout-footer']}>
                © 2025 Maze Game Variant 16
            </footer>
        </div>
    );
};

export default Layout;