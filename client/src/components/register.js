
import React from 'react';

const Register = () => {
    return (
        <div id="register" class="register hidden">
            <div class="text">create min-macro user account</div>
            <form>
              <input type="text" placeholder="username" />
              <input type="password" placeholder="password" />
              <input type="password" placeholder="verify password" />
            </form>
            <div id="register-button" class="button">register</div>
        </div>
    );
}

export default Register;