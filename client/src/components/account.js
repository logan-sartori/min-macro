import React from "react";
import { useHistory } from "react-router-dom";
import { useAuth } from "../services/authContext";

const Account = () => {
  const history = useHistory();
  const { currentUser, logOut } = useAuth();

  const handleClick = () => {
    logOut();
    history.push("/");
  };

  return (
    <div className="account fade">
      <div className="title">Account Settings</div>
      <div className="user">
        welcome {currentUser ? currentUser.username : ""}
      </div>
      <div className="button" onClick={handleClick}>
        logout
      </div>
      <div className="button" onClick={handleClick}>
        change password
      </div>
      <div className="button" onClick={handleClick}>
        delete account
      </div>
    </div>
  );
};

export default Account;
