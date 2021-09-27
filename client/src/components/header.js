import React from 'react';
import { useHistory } from "react-router-dom";

const Header = () => {
    let history = useHistory();

    const titleClick = () => {
      history.push("/");
    }
    return (
        <div className="navbar">
          <div className="logo" onClick={titleClick}>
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