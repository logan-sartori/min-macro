import React, { useState } from "react";
import { useHistory } from "react-router-dom";
import { useAuth } from "../services/authContext";

const SignIn = () => {
  const history = useHistory();
  const [error, setError] = useState(false);
  const [info, setInfo] = useState({
    username: "",
    password: "",
  });
  const { signIn } = useAuth();

  const handleChange = (e) => {
    setError(false);
    setInfo({ ...info, [e.target.name]: e.target.value });
  };

  const handleSignIn = async (e) => {
    e.preventDefault();
    if (await signIn(info)) {
      history.push("/");
    } else {
      setError(true);
    }
  };

  return (
    <div className="signin-container fade">
      <form onSubmit={handleSignIn}>
        {error ? (
          <div className="text error-text">invalid username or password</div>
        ) : (
          <div className="text">enter account info</div>
        )}
        <input
          className={error ? "error" : ""}
          name="username"
          onChange={handleChange}
          type="text"
          placeholder="username"
        />
        <input
          className={error ? "error" : ""}
          name="password"
          onChange={handleChange}
          type="password"
          placeholder="password"
        />
      </form>
      <div id="sign-in-button" type="submit" onClick={handleSignIn} className="button">
        <i className="fas fa-sign-in-alt" />
        sign-in
      </div>
    </div>
  );
};
export default SignIn;
