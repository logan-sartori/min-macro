
export function signInButtonController() {
    $("#sign-in-button").click(() => {
        console.log("sign-in button clicked");
        $(".sign-in").addClass("hidden");
        $("register").removeClass("hidden");
    });
}