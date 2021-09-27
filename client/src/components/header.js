import React from 'react';

const Header = () => {
    return (
        <div className="navbar">
          <div className="logo">
            <div id="nav-title" className="title">min-macro</div>
            <div className="desc">minimalist macro tracker</div>
          </div>
          <div className="menu">
            <div className="item">
              <div className="text-button">search</div>
            </div>
            <div className="item">
              <div className="text-button">track</div>
            </div>
            <div className="item">
              <div className="text-button">account</div>
            </div>
          </div>
        </div>
    );
}

export default Header;