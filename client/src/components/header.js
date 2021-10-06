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
      <div className="logo-container" onClick={titleClick}>
        <div className="logo-text">min-macro</div>
        <div className="sub-text">minimalist macro tracker</div>
      </div>
      <div className="menu-container">
        <div className="menu-item" onClick={accountClick}>
          <div className="icon-button">
            <i className="fas fa-cogs" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
