import React from "react";
import { useHistory } from "react-router-dom";

const Header = () => {
  let history = useHistory();

  const titleClick = () => {
    history.push("/");
  };
  const accountClick = () => {
    history.push("/account");
  };

  return (
    <div className="header-container">
      <div className="logo-container">
        <div className="logo-text" onClick={titleClick}>min-macro</div>
        <div className="sub-text">minimalist macro tracker</div>
      </div>
      <div className="menu-container">
        <div className="menu-item">
          <div className="icon-button">
            <i className="fas fa-cogs" onClick={accountClick}/>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
