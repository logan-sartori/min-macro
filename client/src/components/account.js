import React from "react";
import { useHistory } from "react-router-dom";
import { useAuth } from "../services/authContext";

const Account = () => {
  const history = useHistory();
  const { currentUser, logOut } = useAuth();

  const handleLogout = () => {
    logOut();
    history.push("/");
  };

  return (
    <div className="settings-container fade">
      <div className="main-text">settings</div>
      <div className="settings-container">
        <div>welcome {currentUser.username} </div>
        <div className="button" onClick={handleLogout}>
          <i className="fas fa-sign-out-alt" />
          logout
        </div>
      </div>
    </div>
  );
};

export default Account;
