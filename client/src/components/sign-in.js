
import React, {useEffect, useState} from 'react';
import { useHistory } from "react-router-dom";
import {signin} from '../services/auth';
import {saveUser} from '../util/storageUtil';

const SignIn = ({setUser}) => {
    const history = useHistory();

    useEffect(() => {
        if (!error) {
            handleSignIn();
        }
    }, [error])

    const[info, setInfo] = useState({
        username: "",
        password: "",
    });

    const [error, setError] = useState(false);

    const handleChange = (e) => {
        setError(false);
        setInfo({ ...info, [e.target.name]: e.target.value});
    }

    const isError = (inf) => {
        const {username, password} = inf;
        if (username === "" && password === "") {
            return true;
        } else if (username === "") {
            return true;
        } else if (password === "") {
            return true
        }
        return false;
    }

    const handler = () => {
        setError(isError(info), () => {
            if (!error) handleSignIn();
        });
    }

    const handleSignIn = async (e) => {
        const res = await signin(info);
        console.log(res);
        if (res.error !== "") {
            await setUser(res);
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
            <div id="sign-in-button" onClick= {handler} className="button">sign-in</div>
        </div>
    );
}
export default SignIn;