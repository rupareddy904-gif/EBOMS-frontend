document.getElementById("loginForm").addEventListener("submit", async function(event) {

    event.preventDefault();

    const email = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    const message = document.getElementById("loginMessage");

    try {

        const response = await fetch(
            "http://localhost:8080/api/v1/auth/login",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email: email,
                    password: password
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Invalid email or password");
        }

        sessionStorage.setItem("token", data.token);
        sessionStorage.setItem("role", data.role);

        alert("Login Successful!");

        window.location.href = "dashboard.html";

    } catch (error) {

        message.textContent = error.message;
        message.className = "error";

    }

});