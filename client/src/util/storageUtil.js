   
const storageKeyUser = 'storageKeyUser';

const saveUser = (user) => localStorage.setItem(storageKeyUser, JSON.stringify(user));
const loadUser = () => JSON.parse(localStorage.getItem(storageKeyUser));
const logoutUser = () => localStorage.removeItem(storageKeyUser);

export default {
    saveUser,
    loadUser,
    logoutUser,
};