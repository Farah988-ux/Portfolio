function login() {
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    if (username == "" || password == "") {
        document.getElementById("message").innerHTML =
        "Please fill all fields";
    }
    else {
        document.getElementById("message").innerHTML =
        "Login button clicked successfully!";
    }
}
function signup() {
    document.getElementById("message").innerHTML =
    "Signup option selected!";
}