
import React from 'react';

const Footer = () => {
    const onClick = () => {
        window.open("http://54.88.168.72:3001")
    }
    return (
        <div className="footer-container">
            developed by <span className="text-button"onClick={onClick}>logan sartori</span>
        </div>
    );
}

export default Footer;