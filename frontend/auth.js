
const BASE_URL = "http://localhost:8080/api/users";

// REGISTER
const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirmPassword").value;
        const message = document.getElementById("registerMessage");

        if (password !== confirmPassword) {
            message.textContent = "Passwords do not match!";
            message.style.color = "red";
            return;
        }

        try {
            const response = await fetch(`${BASE_URL}/register`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name: name,
                    email: email,
                    password: password
                })
            });

            const result = await response.text();

            if (!response.ok) {
                throw new Error(result || "Registration failed!");
            }

            if (result.toLowerCase().includes("success")) {
                message.textContent = result;
                message.style.color = "green";
                registerForm.reset();
            } else {
                message.textContent = result;
                message.style.color = "red";
            }

        } catch (error) {
            message.textContent = error.message || "Server connection failed!";
            message.style.color = "red";
        }
    });
}


// LOGIN
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const email = document.getElementById("loginEmail").value.trim();
        const password = document.getElementById("loginPassword").value;
        const message = document.getElementById("loginMessage");

        try {
            const response = await fetch(`${BASE_URL}/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email: email,
                    password: password
                })
            });

            const result = await response.text();

            if (!response.ok) {
                throw new Error(result || "Login failed!");
            }

            message.textContent = result;

            if (result.toLowerCase().includes("success")) {
                message.style.color = "green";
            } else {
                message.style.color = "red";
            }

        } catch (error) {
            message.textContent = error.message || "Server connection failed!";
            message.style.color = "red";
        }
    });
}
