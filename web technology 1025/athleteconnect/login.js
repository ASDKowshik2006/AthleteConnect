function loginUser(){

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    // Empty field check
    if(email === "" || password === ""){
        alert("Please fill all fields");
        return false;
    }

    // Email validation
    if(!email.includes("@") || !email.includes(".")){
        alert("Please enter a valid email address");
        return false;
    }

   
    if(password.length < 6){
        alert("Password must contain at least 6 characters");
        return false;
    }

    let hasNumber = /\d/.test(password);

    if(!hasNumber){
        alert("Password must contain at least one number");
        return false;
    }

    alert("Login Successful");

    window.location.href = "index.html";

    return false;
}