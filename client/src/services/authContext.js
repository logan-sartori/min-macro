
import React, { useContext, useEffect, useState} from 'react';

const AuthContext = React.createContext();

const storageKeyUser = "currentUserKey";

const saveUser = (user) => localStorage.setItem(storageKeyUser, JSON.stringify(user));
const loadUser = () => JSON.parse(localStorage.getItem(storageKeyUser));
const logoutUser = () => localStorage.removeItem(storageKeyUser);

const useAuth = () => {
    return useContext(AuthContext);
}

const AuthProvider = ({children}) => {
    const [currentUser, setCurrentUser] = useState();
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setCurrentUser(loadUser());
        setLoading(false);
    }, []);

    const signIn = async (info) => {
        const res = await fetch("http://localhost:3000/api/signin/", {
            method: 'POST',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(info)
        }).then(res => res.json());

        console.log(res);

        if (!res.error) {
            saveUser(res);
            setCurrentUser(res);
            return true;
        }
        return false;
    };

    const logOut = () => {
        logoutUser();
        setCurrentUser(null);
    }
   
    const value = {
        currentUser,
        signIn,
        logOut,
    }

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
}

export { AuthProvider, useAuth };