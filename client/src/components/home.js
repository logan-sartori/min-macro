import { useHistory } from "react-router-dom";

const Home = () => {
  let history = useHistory();

  const registerButton = () => {
    history.push("/register");
  };

  const signInButton = () => {
    history.push("/signin");
  };

  return (
    <div className="home-screen fade">
      <div className="title">welcome to min-macro!</div>
      <div className="text">
        sign-in to access macro tracker and food search
      </div>
      <div className="row">
        <div
          id="home-register-button"
          className="button"
          onClick={registerButton}
        >
          register
        </div>
        <div id="home-sign-in-button" className="button" onClick={signInButton}>
          sign in
        </div>
      </div>
    </div>
  );
};

export default Home;
