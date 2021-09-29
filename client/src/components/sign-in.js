
import React, {useState} from 'react';
import { useHistory } from "react-router-dom";
import {signin} from '../services/auth';
import {saveUser} from '../util/storageUtil';

const SignIn = ({setUser}) => {

    const history = useHistory();
    const[info, setInfo] = useState({
        username: "",
        password: "",
    });
    
    const handleChange = (e) => {
        setInfo({ ...info, [e.target.name]: e.target.value});
    }

    const handleSubmit = async (e) => {
        if (info.username !== "" && info.password !== "") {
            const user = await signin(info);
            if (user.token !== "") {
                setUser(user);
                saveUser(user);
                history.push("/track");
            }
        }
    }

    return (
        <div id="sign-in" className="sign-in fade">
            <div className="text">enter account info</div>
                <form onSubmit={handleSubmit}>
                    <input name="username" onChange={handleChange} type="text" placeholder="username" />
                    <input name="password" onChange={handleChange} type="password" placeholder="password" />
                </form>
            <div id="sign-in-button" onClick= {handleSubmit} className="button">sign-in</div>
        </div>
    );
}

export default SignIn;