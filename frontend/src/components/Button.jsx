import React from 'react';
import './Button.css';

export const Button = ({ children, onClick, type = 'button', disabled }) => (
  <button
    type={type}
    onClick={onClick}
    disabled={disabled}
    className="glass transition button"
  >
    {children}
  </button>
);
