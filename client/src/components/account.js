
import React from 'react';
import { useHistory } from "react-router-dom";
import { useAuth } from '../services/authContext';

const Account = () => {

    const history = useHistory();
    const { currentUser, logOut } = useAuth();

    const handleClick = () => {
        logOut();
        history.push("/");
    }

    return (
        <div>
            <h1 key="2">{currentUser ? currentUser.username : "none :("}</h1>
            <div key="3"className="button" onClick={handleClick}>logout</div>
        </div>
        
    )
}

export default Account;