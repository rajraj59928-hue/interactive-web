function validateText(field) {
    if (field.value.length < 3) {
        field.style.border = "2px solid red";
    } else {
        field.style.border = "2px solid green";
    }
}

function validateEmail(field) {
    let pattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!field.value.match(pattern)) {
        field.style.border = "2px solid red";
    } else {
        field.style.border = "2px solid green";
    }
}

function highlight(field) {
    field.style.backgroundColor = "#f0f8ff";
}

function removeHighlight(field) {
    field.style.backgroundColor = "white";
}

function confirmSubmit() {
    return confirm("Are you sure you want to submit feedback?");
}
