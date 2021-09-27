
import React from 'react';

const Home = () => {
    return (
        <div className="home-screen active">
            <div className="title">welcome to min-macro!</div>
            <div className="text">sign-in to access macro tracker and food search</div>
            <div className="row">
              <div id="home-register-button" className="button">register</div>
              <div id="home-sign-in-button" className="button">sign in</div>
            </div>
        </div>
    );
}

export default Home;