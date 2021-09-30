
import React, {useState} from 'react';
import { useHistory } from "react-router-dom";
import {signin} from '../services/auth';
import {saveUser} from '../util/storageUtil';

const SignIn = ({setUser}) => {
    const history = useHistory();
    const [error, setError] = useState(false);
    const[info, setInfo] = useState({
        username: "",
        password: "",
    });

    const handleChange = (e) => {
        setError(false);
        setInfo({ ...info, [e.target.name]: e.target.value});
    }

    const handleSignIn = async () => {
        const res = await signin(info);
        console.log(res.username);
        if (!res.error) {
            setUser(res);
            console.log(res)
            saveUser(res);
            history.push("/track");
        } else {
            setError(true);
        }
    }

    return (
        <div id="sign-in" className="sign-in fade">
            {error ? (<div className="text error-text">invalid username or password</div>) :
             (<div className="text">enter account info</div>)}
            <form>
                <input className={error ? "error" : ""} name="username" onChange={handleChange} type="text" placeholder="username" />
                <input className={error ? "error" : ""} name="password" onChange={handleChange} type="password" placeholder="password" />
            </form>
            <div id="sign-in-button" onClick= {handleSignIn} className="button">sign-in</div>
        </div>
    );
}
export default SignIn;