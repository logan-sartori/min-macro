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
  const trackClick = () => {
    history.push("/track");
  };
  const searchClick = () => {
    history.push("/search");
  };
  return (
    <div className="navbar">
      <div className="logo" onClick={titleClick}>
        <div id="nav-title" className="title">
          min-macro
        </div>
        <div className="desc">minimalist macro tracker</div>
      </div>
      <div className="menu">
        <div className="item">
          <div className="text-button" onClick={searchClick}>
            <i className="fas fa-search"></i>search
          </div>
        </div>
        <div className="item">
          <div className="text-button" onClick={trackClick}>
            <i className="fas fa-utensils"></i>track
          </div>
        </div>
        <div className="item">
          <div className="text-button" onClick={accountClick}>
            <i className="fas fa-user"></i>account
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
