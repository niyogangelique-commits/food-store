const users = [
  { id: 1, name: "Angelique", email: "angelique@email.com", password: "password123" },
];

function login(): void {
  const email = (document.getElementById("email") as HTMLInputElement).value;
  const password = (document.getElementById("password") as HTMLInputElement).value;
  const errorMsg = document.getElementById("error-msg") as HTMLParagraphElement;

  const user = users.find(u => u.email === email && u.password === password);

  if (user) {
    localStorage.setItem("loggedInUser", JSON.stringify(user));
    window.location.href = "home.html";
  } else {
    errorMsg.textContent = "Invalid email or password!";
    errorMsg.style.display = "block";
  }
}

document.getElementById("login-btn")?.addEventListener("click", login);