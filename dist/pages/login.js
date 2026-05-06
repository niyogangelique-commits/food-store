"use strict";
var _a;
const users = [
    { id: 1, name: "Angelique", email: "angelique@email.com", password: "password123" },
];
function login() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const errorMsg = document.getElementById("error-msg");
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
        localStorage.setItem("loggedInUser", JSON.stringify(user));
        window.location.href = "home.html";
    }
    else {
        errorMsg.textContent = "Invalid email or password!";
        errorMsg.style.display = "block";
    }
}
(_a = document.getElementById("login-btn")) === null || _a === void 0 ? void 0 : _a.addEventListener("click", login);
