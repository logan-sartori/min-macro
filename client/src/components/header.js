import React, { useEffect, useState } from "react";
import { useHistory } from "react-router-dom";

const Header = ({ showHeader }) => {
  let history = useHistory();
  let [showHeaderText, setShowHeaderText] = useState(true);

  const titleClick = () => {
    history.push("/");
  };
  const accountClick = () => {
    history.push("/account");
  };
  const searchClick = () => {
    history.push("/search");
  };
  const trackClick = () => {
    history.push("/track");
  };
  const viewClick = () => {
    history.push("/view");
  };
  useEffect(() => {
    setShowHeaderText(showHeader);
  }, []);

  return (
    <div className="header-container">
      <div className="logo-container" onClick={titleClick}>
        <div className="logo-text">min-macro</div>
        {showHeaderText ? <div className="sub-text">minimalist macro tracker</div> : ""}
      </div>
      <div className="menu-container">
        <div className="text-button" onClick={viewClick}>
          {/* <div className="icon-button">
            <i className="fas fa-chart-line" />
          </div>} */}
          view
        </div>
        <div className="text-button" onClick={searchClick}>
          {/* <div className="icon-button">
            <i className="fas fa-search" />
          </div> */}
          search
        </div>
        <div className="text-button" onClick={trackClick}>
          {/* <div className="icon-button">
            <i className="fas fa-edit" />
          </div> */}
          track
        </div>
        <div className="text-button" onClick={accountClick}>
          {/* <div className="icon-button">
            <i className="fas fa-cogs" />
          </div> */}
          settings
        </div>
      </div>
    </div>
  );
};

export default Header;
