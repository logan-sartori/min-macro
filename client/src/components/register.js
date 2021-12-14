import React, { useState } from "react";
import { useHistory } from "react-router-dom";
import { useAuth } from "../services/authContext";

const Register = () => {
  const history = useHistory();
  const [errorUsername, setErrorUsername] = useState("");
  const [errorPassword, setErrorPassword] = useState("");
  const { register } = useAuth();
  const [info, setInfo] = useState({
    username: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setErrorUsername("");
    setErrorPassword("");
    setInfo({ ...info, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (info.password !== info.confirmPassword) {
      setErrorPassword("passwords do not match");
    } else if (
      info.password === "" &&
      info.confirmPassword === "" &&
      info.username === ""
    ) {
      setErrorPassword("invalid username and password");
      setErrorUsername();
    } else if (info.password === "" || info.confirmPassword === "") {
      setErrorPassword("invalid password");
    } else if (info.username === "") {
      setErrorUsername("invalid username");
    } else {
      const res = await register({
        username: info.username,
        password: info.password,
      });
      if (res.error) {
        setErrorUsername(res.error);
      } else {
        history.push("/track");
      }
    }
  };

  return (
    <div id="register" className="register fade">
      {!errorUsername ? (
        !errorPassword ? (
          <div className="text">create min-macro user account</div>
        ) : (
          <div className="text error-text">{errorPassword}</div>
        )
      ) : (
        <div className="text error-text">{errorUsername}</div>
      )}
      <form className="input-container">
        <input
          className={errorUsername !== "" ? "error" : ""}
          name="username"
          type="text"
          onChange={handleChange}
          placeholder="username"
        />
        <input
          className={errorPassword !== "" ? "error" : ""}
          name="password"
          type="password"
          onChange={handleChange}
          placeholder="password"
        />
        <input
          className={errorPassword !== "" ? "error" : ""}
          name="confirmPassword"
          type="password"
          onChange={handleChange}
          placeholder="verify password"
        />
      </form>
      <div id="register-button" className="button" onClick={handleRegister}>
        <i className="fas fa-plus" />
        register
      </div>
    </div>
  );
};

export default Register;
