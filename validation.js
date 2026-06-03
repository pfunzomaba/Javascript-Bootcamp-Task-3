const signupForm = document.getElementById("signupForm");

signupForm.addEventListener("submit", function (event) {

    event.preventDefault();

    let isValid = true;

    const username = document.getElementById("username");
    const email = document.getElementById("email");
    const password = document.getElementById("password");
    const terms = document.getElementById("terms");

    document.getElementById("usernameError").textContent = "";
    document.getElementById("emailError").textContent = "";
    document.getElementById("passwordError").textContent = "";
    document.getElementById("termsError").textContent = "";

    username.classList.remove("invalid");
    email.classList.remove("invalid");
    password.classList.remove("invalid");

    if (username.value.trim() === "") {
        document.getElementById("usernameError").textContent =
            "Username is required";
        username.classList.add("invalid");
        isValid = false;
    }

    if (email.value.trim() === "") {
        document.getElementById("emailError").textContent =
            "Email is required";
        email.classList.add("invalid");
        isValid = false;
    } else {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email.value)) {
            document.getElementById("emailError").textContent =
                "Enter a valid email address";
            email.classList.add("invalid");
            isValid = false;
        }
    }

    if (password.value.trim() === "") {
        document.getElementById("passwordError").textContent =
            "Password is required";
        password.classList.add("invalid");
        isValid = false;
    } else if (password.value.length < 8) {
        document.getElementById("passwordError").textContent =
            "Password must be at least 8 characters";
        password.classList.add("invalid");
        isValid = false;
    }

    if (!terms.checked) {
        document.getElementById("termsError").textContent =
            "You must accept the terms";
        isValid = false;
    }

    if (isValid) {
        alert("Signup Successful!");
        signupForm.reset();
    }
});


const resendBtn = document.getElementById("resendBtn");

let countdown = 10;

const timer = setInterval(() => {

    resendBtn.textContent =
        `Resend Verification (${countdown})`;

    countdown--;

    if (countdown < 0) {
        clearInterval(timer);

        resendBtn.disabled = false;

        resendBtn.textContent =
            "Resend Verification";
    }

}, 1000);

resendBtn.addEventListener("click", () => {
    alert("Verification Email Sent!");
});