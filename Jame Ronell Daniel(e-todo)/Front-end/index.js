const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const loginForm = document.getElementById("loginForm");
const submitBtn = document.querySelector(".submit-btn");

function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function validatePassword(password) {
  return password.length >= 6;
}

loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = emailInput.value.trim();
  const password = passwordInput.value;

  if (!validateEmail(email)) {
    emailError.classList.add("show");
    emailInput.classList.add("invalid");
    return;
  } else {
    emailError.classList.remove("show");
    emailInput.classList.remove("invalid");
  }

  if (!validatePassword(password)) {
    passwordError.classList.add("show");
    passwordInput.classList.add("invalid");
    return;
  } else {
    passwordError.classList.remove("show");
    passwordInput.classList.remove("invalid");
  }

  try {
    const data = await login(email, password);

    alert("✅ Welcome ");
    window.location.href = "todo.html";
  } catch (error) {
    alert("❌ Login failed: " + error.message);
  }
});
