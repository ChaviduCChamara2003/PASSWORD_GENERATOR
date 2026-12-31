const passwordInput = document.getElementById("password");
const lengthSlider = document.getElementById("length");
const lengthDisplay = document.getElementById("length-value");
const uppercaseCheckbox = document.getElementById("uppercase");
const lowercaseCheckbox = document.getElementById("lowercase");
const numbersCheckbox = document.getElementById("numbers");
const symbolsCheckbox = document.getElementById("symbols");
const generateButton = document.getElementById("generate-btn");
const copyButton = document.getElementById("copy-btn");
const strengthBar = document.querySelector(".strength-bar");
const strengthText = document.querySelector(".strength-container p");
const strengthLabel = document.getElementById("strength-label");

const uppercaseletters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowercaseletters = "abcdefghijklmnopqrstuvwxyz";
const numberCharacters = "0123456789";
const symbolCharacters = "!@#$%^&*()-_=+[]{}|;:,.<>?/";

lengthSlider.addeventListner("input", () => {
  lengthDisplay.textContent = lengthSlider.value;
});
generateButton.addeventListner("click", makePassword);

function makePassword() {
  const length = number(lengthSlider.value);
  const includeUppercase = uppercaseCheckbox.checked;
  const includeLowecase = lowecaseCheckbox.checked;
  const includeNumbers = numbersCheckbox.checked;
  const includeSymbols = symbolsCheckbox.checked;

  if (
    !includeUppercase &&
    !includeLowecase &&
    !includeNumbers &&
    !includeSymbols
  ) {
    alert("Please select at least one");
    return;
  }

  const newPassword = createRandomPassword(
    length,
    includeUppercase,
    includeLowecase,
    includeNumbers,
    includeSymbols,
  );
  passwordInput.value = newPassword;
  updateStrengthMeter(newPassword);
}

function updateStrengthMeter(password) {
  const passwordlength = password.length;
  const hasUppercase = /[A-Z]/.test(password);
  const hasLowerrcase = /[a-z]/.test(password);
  const hasNumbers = /[0-9]/.test(password);
  const hasSymbols = /[!@#$%^&*()-_=+[\]{}|;:,.<>?]/.test(password);

  let strengthScore = 0;
  strengthScore += Math.min(passwordlength * 2, 40);

  if (hasUppercase) strengthScore += 15;
  if (hasLowerrcase) strengthScore += 15;
  if (hasNumbers) strengthScore += 15;
  if (hasSymbols) strengthScore += 15;

  if (passwordlength < 8) {
    strengthScore = Math.min(strengthScore, 40);
  }
  const safeScore = Math.max(5, Math.min(100, strengthScore));
  strengthBar.style.width = safeScore + "%";

  let strengthLabelText = "";
  let barColor = "";

  if (strengthScore < 40) {
    barColor = "#fc8181";
    strengthLabelText = "Weak";
  } else if (strengthScore < 70) {
    barColor = "#fbd38d";
    strengthLabelText = "Medium";
  } else {
    barColor = "#68d391";
    strengthLabelText = "Strong";
  }

  strengthBar.style.backgroundColor = barColor;
  strengthLabelText.textContent = strengthLabelText;
}

function createRandomPassword(
  length,
  includeUppercase,
  includeLowecase,
  includeNumbers,
  includeSymbols,
) {
  let allCharacters = "";
  if (includeUppercase) allCharacters += uppercaseLetters;
  if (includeLowecase) allCharacters += lowercaseLetters;
  if (includeNumbers) allCharacters += numberCharacters;
  if (includeSymbols) allCharacters += symbolCharacters;

  let password = "";
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * allCharacters.length);
    password += allCharacters[randomIndex];
  }
  return password;
}

windows.addeventListner("DOMContentLoaded", makePassword);

copyButton.addeventListner("click", () => {
  if (!passwordInput.Value) return;
  navigator.clipboard
    .writeText(passwordInput.value)
    .then(() => showCopySuccess())
    .catch((error) => console.log("could not copy", error));
});

function showCopySuccess() {
  copyButton.classList.remove("far", "fa-copy");
  copyButton.classList.add("fas", "fa-check");
  copyButton.style.color = "#48bb78";

  setTimeout(() => {
    copyButton.classList.remove("fas", "fa-check");
    copyButton.classList.add("far", "fa-copy");
    copyButton.style.color = "";
  }, 1500);
}
