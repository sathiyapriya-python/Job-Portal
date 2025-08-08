document.addEventListener("DOMContentLoaded", () => {
    const loginForm = document.getElementById("loginForm");
    const registerForm = document.getElementById("registerForm");
    const showRegister = document.getElementById("showRegister");
    const showLogin = document.getElementById("showLogin");
    const formTitle = document.getElementById("formTitle");

    // Toggle Forms
    showRegister.addEventListener("click", (e) => {
        e.preventDefault();
        loginForm.classList.remove("active");
        registerForm.classList.add("active");
        formTitle.textContent = "Register";
    });

    showLogin.addEventListener("click", (e) => {
        e.preventDefault();
        registerForm.classList.remove("active");
        loginForm.classList.add("active");
        formTitle.textContent = "Login";
    });

    // Login Validation
    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        let valid = true;

        const username = document.getElementById("loginUsername").value.trim();
        const password = document.getElementById("loginPassword").value.trim();

        document.getElementById("loginUsernameError").textContent = "";
        document.getElementById("loginPasswordError").textContent = "";

        if (username === "") {
            document.getElementById("loginUsernameError").textContent = "Username is required";
            valid = false;
        }
        if (password === "") {
            document.getElementById("loginPasswordError").textContent = "Password is required";
            valid = false;
        }

        if (valid) {
            alert("Login successful!");
            loginForm.reset();
        }
    });

    // Register Validation
    registerForm.addEventListener("submit", (e) => {
        e.preventDefault();
        let valid = true;

        const username = document.getElementById("registerUsername").value.trim();
        const email = document.getElementById("registerEmail").value.trim();
        const password = document.getElementById("registerPassword").value.trim();

        document.getElementById("registerUsernameError").textContent = "";
        document.getElementById("registerEmailError").textContent = "";
        document.getElementById("registerPasswordError").textContent = "";

        if (username === "") {
            document.getElementById("registerUsernameError").textContent = "Username is required";
            valid = false;
        }
        if (email === "" || !/^[^ ]+@[^ ]+\.[a-z]{2,3}$/.test(email)) {
            document.getElementById("registerEmailError").textContent = "Valid email is required";
            valid = false;
        }
        if (password.length < 6) {
            document.getElementById("registerPasswordError").textContent = "Password must be at least 6 characters";
            valid = false;
        }

        if (valid) {
            alert("Registration successful!");
            registerForm.reset();
        }
    });
});