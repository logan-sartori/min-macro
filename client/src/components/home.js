import { useHistory } from "react-router-dom";
import { useAuth } from "../services/authContext";

import React from "react";

const Home = () => {
  const { currentUser } = useAuth();
  let history = useHistory();

  const handleSignIn = () => {
    history.push("/signin");
  };

  const handleRegister = () => {
    history.push("/register");
  };
  return (
    <div className="home-container">
      <div className="main-text">
        <div className="title-text">welcome to min-macro</div>
        {!currentUser ? (
          <div className="sub-text">to begin tracking, sign-in</div>
        ) : (
          <div className="sub-text">click below to begin tracking</div>
        )}
      </div>
      {!currentUser ? (
        <div className="button-container">
          <div className="button" onClick={handleSignIn}>
            <i className="fas fa-sign-in-alt" />
            sign-in
          </div>
          <div className="button" onClick={handleRegister}>
            <i className="fas fa-sign-in-alt" />
            register
          </div>
        </div>
      ) : (
        <div></div>
      )}
      
      <div className="panel-container">
        <div className="panel">
          <i className="icon fas fa-chart-line" />
          <div className="panel-text">view</div>
        </div>
        <div className="panel">
          <i className="icon fas fa-search" />
          <div className="panel-text">search</div>
        </div>
        <div className="panel">
          <i className="icon far fa-edit" />
          <div className="panel-text">track</div>
        </div>
      </div>
    </div>
  );
};

export default Home;
