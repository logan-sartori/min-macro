import React, { useEffect, useState } from "react";
import { useHistory } from "react-router-dom";
import { useAuth } from "../services/authContext";
import { saveSettings } from "../services/database";

const Account = ({ setGoalCalories }) => {
  const history = useHistory();
  const { currentUser, logOut } = useAuth();
  const [settingsCals, setSettingsCals] = useState();

  const handleLogout = () => {
    logOut();
    history.push("/");
  };

  const save = async () => {
    await saveSettings({ username: currentUser.username, settings: { goalCalories: settingsCals } }, currentUser.token);
    setGoalCalories(settingsCals);
  };

  const handleCaloriesChange = (e) => {
    console.log("test");
    setSettingsCals(e.target.value);
  };

  return (
    <div className="settings-container fade">
      <div className="main-text">settings</div>
      <div style={{display: "flex", gap: "1rem", alignItems: "center"}}>
        <input type="text" placeholder="goal calories" onChange={handleCaloriesChange} />
        <div className="button" onClick={save}>
          <i className="fas fa-plus" />
          save
        </div>
      </div>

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
