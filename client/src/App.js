import React, {useState, useEffect} from 'react';
import './style.css';
import Header from './components/header';
import Footer from './components/footer';
import Home from './components/home';
import Register from './components/register';
import SignIn from './components/sign-in';
import Track from './components/track';
import Account from './components/account';
import {loadUser} from './util/storageUtil';
import Search from './components/search';
import {BrowserRouter as Router, Switch, Route, Redirect } from 'react-router-dom';

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const signedInUser = loadUser();
    if (signedInUser) {
      setUser(signedInUser);
    }
  }, []); 

  return (
    <Router>
      <div className="main">
        <div className="center">
          <Header />
          <Switch>
            <Route exact path="/" component={Home} />
            <Route path="/register" component={Register} />
            <Route path="/signin">
              <SignIn setUser={setUser} />
            </Route>  
            {
              user || loadUser() ? ([
                <Route key="account" path="/account">
                  <Account setUser={setUser} />
                </Route>,
                <Route key="search" path="/search" component={Search} />,
                <Route user={user} key="track" path="/track" component={Track} />
              ]) : (<Redirect to="/" />)
            }
            <Route render={() => <Redirect to={{pathname: "/"}} />} />
          </Switch>
          <Footer />
        </div>
      </div>
    </Router>
  );
}

export default App;
