const form = document.getElementById("registerForm");
const message = document.getElementById("message");
const API_BASE_URL = "http://localhost:5000/api/auth";

form.addEventListener("submit", async function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim().toLowerCase();
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;

  if (!name || !email || !password || !confirmPassword) {
    message.style.color = "red";
    message.textContent = "Please fill all fields.";
    return;
  }

  if (password !== confirmPassword) {
    message.style.color = "red";
    message.textContent = "Passwords do not match.";
    return;
  }

  try {
    const response = await fetch(`${API_BASE_URL}/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, email, password, confirmPassword }),
    });

    const data = await response.json();

    if (!response.ok || !data.success) {
      message.style.color = "red";
      message.textContent = data.message || "Registration failed.";
      return;
    }

    message.style.color = "#16a34a";
    message.textContent = data.message || "Registration Successful ✔";

    setTimeout(() => {
      window.location.href = "../Login page/index.html";
    }, 1500);
  } catch (error) {
    console.error(error);
    message.style.color = "red";
    message.textContent = "Could not connect to the server.";
  }
});
