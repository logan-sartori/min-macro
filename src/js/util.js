
export function toggleView(item) {
    $(item).hasClass("hidden") ? 
    $(item).removeClass("hidden").addClass("active") :
    $(item).removeClass("active").addClass("hidden");
}

