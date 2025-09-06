const form = document.getElementById("registrationForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");
const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const confirmPasswordError = document.getElementById("confirmPasswordError");
nameInput.addEventListener("input", () => nameError.textContent = "");
emailInput.addEventListener("input", () => emailError.textContent = "");
passwordInput.addEventListener("input", () => passwordError.textContent = "");
confirmPasswordInput.addEventListener("input", () => confirmPasswordError.textContent = "");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  let isValid = true;
  const nameValue = nameInput.value.trim();
  const namePattern = /^[A-Za-z\s]+$/;
  if (!nameValue.match(namePattern) || nameValue === "") {
    nameError.textContent = "Name can only contain letters and spaces.";
    isValid = false;
  }
  const emailValue = emailInput.value.trim();
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!emailValue.match(emailPattern)) {
    emailError.textContent = "Please enter a valid email address.";
    isValid = false;
  }
  const passwordValue = passwordInput.value;
  if (passwordValue.length < 6) {
    passwordError.textContent = "Password must be at least 6 characters.";
    isValid = false;
  }
  const confirmPasswordValue = confirmPasswordInput.value;
  if (passwordValue !== confirmPasswordValue) {
    confirmPasswordError.textContent = "Passwords do not match.";
    isValid = false;
  }

  if (isValid) {
    alert("Form submitted successfully!");
    form.reset();
  }
});
