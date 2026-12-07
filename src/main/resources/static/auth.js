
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
                body: JSON.stringify({ name, email, password })
            });

            const result = await response.text();

            if (!response.ok || !result.toLowerCase().includes("success")) {
                throw new Error(result || "Registration failed!");
            }

            message.textContent = result;
            message.style.color = "green";
            registerForm.reset();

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
                body: JSON.stringify({ email, password })
            });

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || "Login failed!");
            }

            sessionStorage.setItem("userId", result.userId);
            sessionStorage.setItem("userName", result.name);
            sessionStorage.setItem("userRole", result.role);

            message.textContent = result.message;
            message.style.color = "green";

            window.location.href = "dashboard.html";

        } catch (error) {
            message.textContent = error.message || "Server connection failed!";
            message.style.color = "red";
        }
    });
}

