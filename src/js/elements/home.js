import { toggleView } from "../util.js";

export function setHomeRegisterButton() {
    $("#home-register").click(() => {
        toggleView(".home-screen");
        toggleView(".register");
    });
}