const lengthInput = document.getElementById("length");
const lengthVal = document.getElementById("lengthVal");
const passwordInput = document.getElementById("password");
const copyBtn = document.getElementById("copyBtn");
const generateBtn = document.getElementById("generateBtn");
const strengthBar = document.getElementById("strengthBar");
const strengthText = document.getElementById("strengthText");
const themeSelect = document.getElementById("themeSelect");

lengthInput.addEventListener("input", () => {
  lengthVal.textContent = lengthInput.value;
});

copyBtn.addEventListener("click", () => {
  passwordInput.select();
  document.execCommand("copy");
  copyBtn.textContent = "✅";
  setTimeout(() => copyBtn.textContent = "📋", 1500);
});

generateBtn.addEventListener("click", generatePassword);

themeSelect.addEventListener("change", () => {
  document.body.className = themeSelect.value;
});

function generatePassword() {
  const length = +lengthInput.value;
  const useUpper = document.getElementById("uppercase").checked;
  const useLower = document.getElementById("lowercase").checked;
  const useNumbers = document.getElementById("numbers").checked;
  const useSymbols = document.getElementById("symbols").checked;

  const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const lower = "abcdefghijklmnopqrstuvwxyz";
  const numbers = "0123456789";
  const symbols = "!@#$%^&*()_+-=[]{}|;:,.<>?";

  let charSet = "";
  if (useUpper) charSet += upper;
  if (useLower) charSet += lower;
  if (useNumbers) charSet += numbers;
  if (useSymbols) charSet += symbols;

  if (!charSet) {
    passwordInput.value = "⚠️ Select at least one option!";
    updateStrength(0);
    return;
  }

  let password = "";
  for (let i = 0; i < length; i++) {
    password += charSet[Math.floor(Math.random() * charSet.length)];
  }

  passwordInput.value = password;
  updateStrength(length + charSet.length);
}

function updateStrength(score) {
  const bar = strengthBar.querySelector("::after");
  const percent = Math.min(100, score / 2);
  strengthBar.style.setProperty("--width", `${percent}%`);
  const strength = percent < 30 ? "Weak" : percent < 70 ? "Good" : "Strong";
  strengthText.textContent = strength;
  strengthBar.querySelector("::after").style.width = `${percent}%`;
}