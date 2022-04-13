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

  const About = () => {
    return (
      <div style={{ maxWidth: "75%" }}>
        <p>brief about</p>
        <p>
          This app was my first experience with full stack web development. As some of my friends have begun to use it,
          I have been maintaining it when I have time between my coursework, as I am still in college. This does work
          with a free API key that has a limited amount of uses, so if searching seems to be broken I am most likely out
          of API accesses for the day.
        </p>
        <p>
          The styling of this site was heavily inspired by{" "}
          <span className="text-button" onClick={() => window.open("https://monkeytype.com")}>
            monkeytype
          </span>
          . I really enjoy using their site and the styles in which it is composed of.
        </p>
      </div>
    );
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
      <About />
    </div>
  );
};

export default Account;
