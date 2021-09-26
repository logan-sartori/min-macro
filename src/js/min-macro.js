import {registerButtonController} from "./elements/register.js";
import {signInButtonController} from "./elements/sign-in.js";
import {setHomeRegisterButton} from "./elements/home.js";
$(document).ready(() => {
    registerButtonController();
    signInButtonController();
    setHomeRegisterButton();
});