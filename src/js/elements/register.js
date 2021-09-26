
export function registerButtonController() {
    $("#register-button").click(() => {
        console.log("register button clicked");
        $(".register").addClass("hidden");
        $(".sign-in").removeClass("hidden");
    });
}
