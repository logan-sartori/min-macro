
import React from 'react';

const Footer = () => {
    const onClick = () => {
        window.open("https://logansartori.dev")
    }
    return (
        <div className="footer-container">
            developed by <span className="text-button"onClick={onClick}>logan sartori</span>
        </div>
    );
}

export default Footer;