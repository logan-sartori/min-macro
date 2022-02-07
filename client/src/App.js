import Header from "./components/header";
import Footer from "./components/footer";
import Home from "./components/home";
import Register from "./components/register";
import SignIn from "./components/sign-in";
import Account from "./components/account";
import Track from "./components/track";
import Search from "./components/search";
import View from "./components/view";
import PrivateRoute from "./components/privateRoute";
import "./css/all.css";
import "./css/app.css";

import { BrowserRouter as Router, Switch, Route, Redirect } from "react-router-dom";
import { AuthProvider } from "./services/authContext";
import { useState } from "react";

function App() {
  const [goalCalories, setGoalCalories] = useState(3000);

  const basename = process.env.REACT_APP_BASENAME || null

  return (
    <Router basename={basename}>
      <AuthProvider>
        <div className="main-container">
          <div className="center-container">
            <Header showHeader={true} />
            <Switch>
              <Route exact path="/" component={Home} />
              <Route path="/register" component={Register} />
              <Route path="/signin" component={SignIn} />
              <PrivateRoute path="/track" component={Track} data={{goalCalories}}/>
              <PrivateRoute path="/search" component={Search} />
              <PrivateRoute path="/account" component={Account} data={{setGoalCalories}} />
              <PrivateRoute path="/view" component={View} />
              <Route render={() => <Redirect to={{ pathname: "/" }} />} />
            </Switch>
            <Footer />
          </div>
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;
