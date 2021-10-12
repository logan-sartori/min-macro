import React, {useEffect, useState} from "react";
import { useHistory } from "react-router-dom";

const Header = ({showHeader}) => {
  let history = useHistory();
  let [showHeaderText, setShowHeaderText] = useState(true);

  const titleClick = () => {
    history.push("/");
  };
  const accountClick = () => {
    history.push("/account");
  };
  useEffect(() =>{
    setShowHeaderText(showHeader)
  }, [])
  

  return (
    <div className="header-container">
      <div className="logo-container" onClick={titleClick}>
        <div className="logo-text">min-macro</div>
        {showHeaderText ? <div className="sub-text">minimalist macro tracker</div> : ""}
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
