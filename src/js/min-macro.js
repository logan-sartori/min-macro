import {registerButtonController} from "./elements/register.js";
import {signInButtonController} from "./elements/sign-in.js";
import {setHomeRegisterButton} from "./elements/home.js";
import {setNavClick} from "./elements/nav.js";

$(document).ready(() => {
    registerButtonController();
    signInButtonController();
    setHomeRegisterButton();
    setNavClick();
});
