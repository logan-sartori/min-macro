
import React from 'react';
import { useHistory } from "react-router-dom";

const Account = ({setUser}) => {
    const history = useHistory();
    const handleClick = () => {
        localStorage.clear();
        setUser(null);
        history.push("/signin");
    }

    return (
        <div>
            <div className="button" onClick={handleClick}>logout</div>
        </div>
        
    )
}

export default Account;