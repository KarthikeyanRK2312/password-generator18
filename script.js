const passwordEl = document.getElementById("password");
const lengthEl = document.getElementById("length");
const lenVal = document.getElementById("lenVal");
const bar = document.getElementById("bar");

// ✅ FIX: Proper DOM references
const upperEl = document.getElementById("upper");
const lowerEl = document.getElementById("lower");
const numbersEl = document.getElementById("numbers");
const symbolsEl = document.getElementById("symbols");

const UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const LOWER = "abcdefghijklmnopqrstuvwxyz";
const NUMBERS = "0123456789";
const SYMBOLS = "!@#$%^&*()_+[]{}<>?";

lengthEl.addEventListener("input", () => {
  lenVal.textContent = lengthEl.value;
  generatePassword();
});

function generatePassword() {
  let chars = "";

  if (upperEl.checked) chars += UPPER;
  if (lowerEl.checked) chars += LOWER;
  if (numbersEl.checked) chars += NUMBERS;
  if (symbolsEl.checked) chars += SYMBOLS;

  if (chars === "") {
    passwordEl.value = "";
    bar.style.width = "0%";
    return;
  }

  let password = "";
  for (let i = 0; i < lengthEl.value; i++) {
    password += chars[Math.floor(Math.random() * chars.length)];
  }

  passwordEl.value = password;
  updateStrength(chars.length);
}

function updateStrength(typeSize) {
  let strength = 0;

  if (lengthEl.value >= 8) strength++;
  if (lengthEl.value >= 12) strength++;
  if (typeSize >= 40) strength++;

  if (strength === 1) {
    bar.style.width = "33%";
    bar.style.background = "red";
  } else if (strength === 2) {
    bar.style.width = "50%";
    bar.style.background = "orange";
  } else {
    bar.style.width = "100%";
    bar.style.background = "lime";
  }
}

function copyPassword() {
  if (!passwordEl.value) return;
  navigator.clipboard.writeText(passwordEl.value);
  alert("Password copied!");
}

// Auto-generate on load
generatePassword();