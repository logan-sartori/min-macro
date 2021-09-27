import {toggleView} from "../util.js";

export function setNavClick() {
    $("#nav-title").click(() => {
        toggleView(".active");
        toggleView(".home-screen");
    });
}