
import React from 'react';

const Register = () => {
    const handleClick = () => {
        console.log("button clicked");
    }
    return (
        <div id="register" className="register fade">
            <div className="text">create min-macro user account</div>
            <form>
              <input type="text" placeholder="username" />
              <input type="password" placeholder="password" />
              <input type="password" placeholder="verify password" />
            </form>
            <div id="register-button" className="button" onClick={handleClick}>register</div>
        </div>
    );
}

export default Register;