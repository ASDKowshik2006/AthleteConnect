function registerUser() {

    let password =
        document.getElementById("password").value;

    let confirmPassword =
        document.getElementById("confirmPassword").value;

   
    if (password !== confirmPassword) {

        alert("Passwords do not match");

        return false;
    }

    let registrationNumber =
        "ATH" + Math.floor(100000 + Math.random() * 900000);

    alert(
        "Registration Successful!\n\n" +
        "Your Registration Number: " +
        registrationNumber
    );
e
    window.location.href = "login.html";

    return false;
}