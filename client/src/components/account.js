import React, { useEffect, useState } from "react";
import { useHistory } from "react-router-dom";
import { useAuth } from "../services/authContext";
import { saveSettings } from "../services/database";

const Account = ({ setGoalCalories }) => {
  const history = useHistory();
  const { currentUser, logOut } = useAuth();
  const [settingsCals, setSettingsCals] = useState();
  const [saved, setSaved] = useState();

  const handleLogout = () => {
    logOut();
    history.push("/");
  };

  const save = async () => {
    await saveSettings(
      { username: currentUser.username, settings: { goalCalories: settingsCals } },
      currentUser.token
    ).then((res) => setSaved(res.result));
    setGoalCalories(settingsCals);
  };

  const handleCaloriesChange = (e) => {
    setSettingsCals(e.target.value);
    setSaved();
  };

  return (
    <div className="settings-container fade">
      <div className="calorie-container">
        <div>goal calories</div>
        <div className="input-container">
          <input type="text" placeholder="goal calories" onChange={handleCaloriesChange} />
          <div className="button" onClick={save}>
            <i className="fas fa-plus" />
            save
          </div>
        </div>
        <div className="saved">{saved !== undefined ? `saved goal!` : ""}</div>
      </div>
      <div className="logout-container">
        <div className="button" onClick={handleLogout}>
          <i className="fas fa-sign-out-alt" />
          logout
        </div>
      </div>
    </div>
  );
};

export default Account;
