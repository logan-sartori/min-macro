
import React from 'react';

const SignIn = () => {
    return (
        <div id="sign-in" className="sign-in fade">
            <div className="text">enter account info</div>
                <form>
                    <input type="text" placeholder="username" />
                    <input type="password" placeholder="password" />
                </form>
            <div id="sign-in-button" className="button">sign-in</div>
        </div>
    );
}

export default SignIn;