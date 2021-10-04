import "./style.css";
import Header from "./components/header";
import Footer from "./components/footer";
import Home from "./components/home";
import Register from "./components/register";
import SignIn from "./components/sign-in";
import Track from "./components/track";
import Account from "./components/account";
import Search from "./components/search";
import PrivateRoute from "./components/privateRoute";
import "./all.css";
import "./app.css";

import {
  BrowserRouter as Router,
  Switch,
  Route,
  Redirect,
} from "react-router-dom";
import { AuthProvider } from "./services/authContext";

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="main-container">
          <div className="center-container">
            <Header />
            <Switch>
              <Route exact path="/" component={Home} />
              <Route path="/register" component={Register} />
              <Route path="/signin" component={SignIn} />
              <PrivateRoute path="/track" component={Track} />
              <PrivateRoute path="/account" component={Account} />
              <PrivateRoute path="/search" component={Search} />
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
