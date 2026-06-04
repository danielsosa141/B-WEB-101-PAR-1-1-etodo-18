const firstNameInput = document.getElementById("firstName");
const lastNameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

const firstNameError = document.getElementById("firstNameError");
const lastNameError = document.getElementById("lastNameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");

const strengthBar = document.getElementById("strengthBar");
const strengthText = document.getElementById("strengthText");

const registerForm = document.getElementById("registerForm");
const submitBtn = document.querySelector(".submit-btn");

const letter = document.getElementById("letter");
const capital = document.getElementById("capital");
const number = document.getElementById("number");
const length = document.getElementById("length");
const spe = document.getElementById("spe");

function validateName(name) {
  return name.trim().length >= 2 && /^[a-zA-ZÀ-ÿ\s-]+$/.test(name);
}

function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function checkPasswordStrength(password) {
  let strength = 0;

  if (password.length >= 8) strength++;
  if (password.length >= 12) strength++;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
  if (/\d/.test(password)) strength++;
  if (/[^a-zA-Z0-9]/.test(password)) strength++;

  return strength;
}

function updateStrengthBar(password) {
  if (password.length === 0) {
    strengthBar.style.width = "0";
    strengthText.textContent = "";
    return;
  }

  const strength = checkPasswordStrength(password);
  let width = 0;
  let className = "";
  let text = "";

  if (strength <= 2) {
    width = 33;
    className = "strength-weak";
    text = "Faible";
  } else if (strength <= 4) {
    width = 66;
    className = "strength-medium";
    text = "Moyen";
  } else {
    width = 100;
    className = "strength-strong";
    text = "Fort";
  }

  strengthBar.style.width = width + "%";
  strengthBar.className = "strength-fill " + className;
  strengthText.textContent = text;
  strengthText.style.color =
    className === "strength-weak"
      ? "#e74c3c"
      : className === "strength-medium"
      ? "#f39c12"
      : className === "strength-strong";
  ("#27ae60");
}

firstNameInput.addEventListener("input", function () {
  const firstName = this.value;

  if (firstName === "") {
    firstNameError.classList.remove("show");
    this.classList.remove("invalid", "valid");
  } else if (!validateName(firstName)) {
    firstNameError.classList.add("show");
    this.classList.add("invalid");
    this.classList.remove("valid");
  } else {
    firstNameError.classList.remove("show");
    this.classList.remove("invalid");
    this.classList.add("valid");
  }

  checkFormValidity();
});

lastNameInput.addEventListener("input", function () {
  const lastName = this.value;

  if (lastName === "") {
    lastNameError.classList.remove("show");
    this.classList.remove("invalid", "valid");
  } else if (!validateName(lastName)) {
    lastNameError.classList.add("show");
    this.classList.add("invalid");
    this.classList.remove("valid");
  } else {
    lastNameError.classList.remove("show");
    this.classList.remove("invalid");
    this.classList.add("valid");
  }

  checkFormValidity();
});

emailInput.addEventListener("input", function () {
  const email = this.value.trim();

  if (email === "") {
    emailError.classList.remove("show");
    this.classList.remove("invalid", "valid");
  } else if (!validateEmail(email)) {
    emailError.classList.add("show");
    this.classList.add("invalid");
    this.classList.remove("valid");
  } else {
    emailError.classList.remove("show");
    this.classList.remove("invalid");
    this.classList.add("valid");
  }

  checkFormValidity();
});

passwordInput.addEventListener("input", function () {
  const password = this.value;

  updateStrengthBar(password);

  if (password === "") {
    passwordError.classList.remove("show");
    this.classList.remove("invalid", "valid");
  } else if (password.length < 12) {
    passwordError.classList.add("show");
    this.classList.add("invalid");
    this.classList.remove("valid");
  } else {
    passwordError.classList.remove("show");
    this.classList.remove("invalid");
    this.classList.add("valid");
  }

  checkFormValidity();
});

function checkFormValidity() {
  const firstName = firstNameInput.value;
  const lastName = lastNameInput.value;
  const email = emailInput.value.trim();
  const password = passwordInput.value;

  const isFirstNameValid = validateName(firstName);
  const isLastNameValid = validateName(lastName);
  const isEmailValid = validateEmail(email);
  const isPasswordValid = password.length >= 12;

  submitBtn.disabled = !(
    isFirstNameValid &&
    isLastNameValid &&
    isEmailValid &&
    isPasswordValid
  );
}

registerForm.addEventListener("submit", async function (e) {
  e.preventDefault();

  const firstName = firstNameInput.value.trim();
  const lastName = lastNameInput.value.trim();
  const email = emailInput.value.trim();
  const password = passwordInput.value;

  let isValid = true;

  if (!validateName(firstName)) {
    firstNameError.classList.add("show");
    firstNameInput.classList.add("invalid");
    isValid = false;
  }

  if (!validateName(lastName)) {
    lastNameError.classList.add("show");
    lastNameInput.classList.add("invalid");
    isValid = false;
  }

  if (!validateEmail(email)) {
    emailError.classList.add("show");
    emailInput.classList.add("invalid");
    isValid = false;
  }

  if (password.length < 12) {
    passwordError.classList.add("show");
    passwordInput.classList.add("invalid");
    isValid = false;
  }

  if (!isValid) {
    return;
  }

  submitBtn.disabled = true;

  try {
    await register(firstName, lastName, email, password);

    alert(`✅ Inscription réussie !\nBienvenue ${firstName} ${lastName} !`);

    window.location.href = "index.html";
  } catch (error) {
    alert("Registration failed: " + error.message);
    submitBtn.disabled = false;
  }
});

checkFormValidity();

passwordInput.onfocus = function () {
  document.getElementById("message").style.display = "block";
};

passwordInput.onblur = function () {
  document.getElementById("message").style.display = "none";
};

passwordInput.onkeyup = function () {
  let lowersCaseLetter = /[a-z]/g;
  if (passwordInput.value.match(lowersCaseLetter)) {
    letter.classList.remove("invalid");
    letter.classList.add("valid");
  } else {
    letter.classList.remove("valid");
    letter.classList.add("invalid");
  }
  let upperCaseLetter = /[A-Z]/g;
  if (passwordInput.value.match(upperCaseLetter)) {
    capital.classList.remove("invalid");
    capital.classList.add("valid");
  } else {
    capital.classList.remove("valid");
    capital.classList.add("invalid");
  }
  let numbers = /[0-9]/g;
  if (passwordInput.value.match(numbers)) {
    number.classList.remove("invalid");
    number.classList.add("valid");
  } else {
    number.classList.remove("valid");
    number.classList.add("invalid");
  }

  if (passwordInput.value.length >= 12) {
    length.classList.remove("invalid");
    length.classList.add("valid");
  } else {
    length.classList.remove("valid");
    length.classList.add("invalid");
  }

  let speChar = /[^a-zA-Z\d]/;
  if (passwordInput.value.match(speChar)) {
    spe.classList.remove("invalid");
    spe.classList.add("valid");
  } else {
    spe.classList.remove("valid");
    spe.classList.add("invalid");
  }
};
