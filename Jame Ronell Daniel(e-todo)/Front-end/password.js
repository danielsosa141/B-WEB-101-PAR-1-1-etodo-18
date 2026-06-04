const myInput = document.getElementById("newPassword");
const letter = document.getElementById("letter");
const Capital = document.getElementById("capital");
const number = document.getElementById("number");
const length = document.getElementById("length");
const spe = document.getElementById("spe");
//CONSTS FOR GET ELEMENTS FROM FORM
const resetPasswordForm = document.getElementById("resetForm");
const resetPasswordNew = document.getElementById("newPassword");
const resetPasswordConfirm = document.getElementById("confirmPassword");

myInput.onfocus = function () {
  document.getElementById("message").style.display = "Block";
};

myInput.onblur = function () {
  document.getElementById("message").style.display = "none";
};

myInput.onkeyup = function () {
  let lowersCaseLetter = /["a-z"]/g;
  if (myInput.value.match(lowersCaseLetter)) {
    letter.classList.remove("invalid");
    letter.classList.add("valid");
  } else {
    letter.classList.remove("valid");
    letter.classList.add("invalid");
  }
  let upperCaseLetter = /["A-Z"]/g;
  if (myInput.value.match(upperCaseLetter)) {
    capital.classList.remove("invalid");
    capital.classList.add("valid");
  } else {
    capital.classList.remove("valid");
    capital.classList.add("invalid");
  }
  let numbers = /["0-9"]/g;
  if (myInput.value.match(numbers)) {
    number.classList.remove("invalid");
    number.classList.add("valid");
  } else {
    number.classList.remove("valid");
    number.classList.add("invalid");
  }

  if (myInput.value.length >= 12) {
    length.classList.remove("invalid");
    length.classList.add("valid");
  } else {
    length.classList.remove("valid");
    length.classList.add("invalid");
  }

  let speChar = /[^a-zA-Z\d]/;
  if (myInput.value.match(speChar)) {
    spe.classList.remove("invalid");
    spe.classList.add("valid");
  } else {
    spe.classList.remove("valid");
    spe.classList.add("invalid");
  }
};

//GET ELEMENTS FROM FORM

resetPasswordForm.addEventListener("submit", async (e) => {
  e.preventDefault;
  const newPassword = resetPasswordNew.value;
  const confirmPassword = resetPasswordConfirm.value;

  try {
    await updatePassword(newPassword, confirmPassword);
    alert("Your password is changed");
  } catch (error) {
    alert("Changing password failed" + error.message);
  }
});
