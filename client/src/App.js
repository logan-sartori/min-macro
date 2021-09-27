import React from 'react';
import './style.css';
import Header from './components/header';
import Footer from './components/footer';
import Home from './components/home';
import Register from './components/register';
import SignIn from './components/sign-in';
import {BrowserRouter as Router, Switch, Route, Redirect } from 'react-router-dom';

function App() {

  return (
    <Router>
      <div className="main">
        <div className="center">
          <Header />
          <Switch>
            <Route exact path="/" component={Home} />
            <Route path="/register" component={Register} />
            <Route path="/signin" component={SignIn} />
            <Route render={() => <Redirect to={{pathname: "/"}} />} />
          </Switch>
          <Footer />
        </div>
      </div>
    </Router>
  );
}

export default App;
