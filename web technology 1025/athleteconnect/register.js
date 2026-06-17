function registerUser(){

    let password =
        document.getElementById("password").value;

    let confirmPassword =
        document.getElementById("confirmPassword").value;

    if(password !== confirmPassword){

        alert("Passwords do not match");

        return false;
    }

    alert("Registration Successful");

    window.location.href = "login.html";

    return false;
}