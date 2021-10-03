import { useHistory } from "react-router-dom";
import { useAuth } from "../services/authContext";
import MacroChart from "./macroChart";

const Home = () => {
  let history = useHistory();

  const { currentUser } = useAuth();

  const registerButton = () => {
    history.push("/register");
  };

  const signInButton = () => {
    history.push("/signin");
  };

  const trackButton = () => {
    history.push("/track");
  };

  return (
    <div className="home-screen fade">
      <div className="title">welcome to min-macro!</div>
      {!currentUser ? (
        <div className="text">sign-in to access macro tracker and food search</div>
      ) : (
        <div className="text">version 0.1</div>
      )}
      <MacroChart />
      <div className="row">
        {!currentUser
          ? [
              <div id="home-sign-in-button" className="button" onClick={signInButton}>
                sign in
              </div>,
              <div id="home-register-button" className="button" onClick={registerButton}>
                register
              </div>,
            ]
          : ((<div className="button">track</div>),
            (
              <div className="button" onClick={trackButton}>
                track
              </div>
            ))}
      </div>
    </div>
  );
};

export default Home;
