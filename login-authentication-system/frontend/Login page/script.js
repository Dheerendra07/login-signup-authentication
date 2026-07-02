const form = document.getElementById("loginForm");
const message = document.getElementById("message");
const API_BASE_URL = "http://localhost:5000/api/auth";

form.addEventListener("submit", async function (e) {
  e.preventDefault();

  const email = document.getElementById("email").value.trim().toLowerCase();
  const password = document.getElementById("password").value;

  if (!email || !password) {
    message.style.color = "red";
    message.textContent = "Please enter your email and password.";
    return;
  }

  try {
    const response = await fetch(`${API_BASE_URL}/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (!response.ok || !data.success) {
      message.style.color = "red";
      message.textContent = data.message || "Invalid Email or Password";
      return;
    }

    localStorage.setItem("authToken", data.token);
    localStorage.setItem("loggedInUser", JSON.stringify(data.user));

    message.style.color = "green";
    message.textContent = "Login Successful!";

    alert("Welcome " + data.user.name);
  } catch (error) {
    console.error(error);
    message.style.color = "red";
    message.textContent = "Could not connect to the server.";
  }
});
