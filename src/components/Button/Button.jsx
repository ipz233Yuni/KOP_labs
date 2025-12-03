import React from 'react';
import styles from './Button.module.scss';

const Button = ({ onClick, children, variant = 'primary' }) => {

    const className = `${styles.btn} ${styles[`btn-${variant}`]}`;

    return (
        <button className={className} onClick={onClick}>
            {children}
        </button>
    );
};

export default Button;