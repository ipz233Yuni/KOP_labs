import React from 'react';
import './Button.scss';

const Button = ({ onClick, children, variant = 'primary' }) => {
    return (
        <button className={`btn btn-${variant}`} onClick={onClick}>
            {children}
        </button>
    );
};

export default Button;