const num1El = document.getElementById("num1");
const num2El = document.getElementById("num2");
const opEl = document.getElementById("operations");
const btnEl = document.getElementById("calcBtn");

const historyEl = document.getElementById("history");
const errorsRow = document.getElementById("errorsRow");
const errorsText = document.getElementById("errorsText");

const MAX_LINES = 8;
let history = [];

function isValidNumberString(s) {
  return /^-?\d+(?:[.,]\d+)?$/.test(s.trim());
}

function parseNumber(s) {
  return Number(s.trim().replace(",", "."));
}

function showErrors(messages) {
  if (!messages.length) {
    errorsRow.classList.remove("show");
    errorsText.textContent = "";
    return;
  }
  errorsRow.classList.add("show");
  errorsText.textContent = messages.join(" ");
}

function clearError(el) {
  el.classList.remove("error");
}

function setError(el) {
  el.classList.add("error");
}

function renderHistory() {
  historyEl.innerHTML = "";

  history.forEach((line, idx) => {
    const div = document.createElement("div");
    div.className =
      "history-line " + (idx === history.length - 1 ? "new" : "old");
    div.textContent = line;
    historyEl.appendChild(div);
  });
}

function calculate() {
  const aRaw = num1El.value;
  const bRaw = num2El.value;

  clearError(num1El);
  clearError(num2El);

  const errors = [];

  if (!aRaw.trim()) {
    setError(num1El);
    errors.push("Первое число не введено.");
  } else if (!isValidNumberString(aRaw)) {
    setError(num1El);
    errors.push("Неверный формат первого числа.");
  }

  if (!bRaw.trim()) {
    setError(num2El);
    errors.push("Второе число не введено.");
  } else if (!isValidNumberString(bRaw)) {
    setError(num2El);
    errors.push("Неверный формат второго числа.");
  }

  if (errors.length) {
    showErrors(errors);
    return;
  }

  const a = parseNumber(aRaw);
  const b = parseNumber(bRaw);
  const op = opEl.value;

  if (!Number.isFinite(a)) {
    setError(num1El);
    errors.push("Первое число не является числом.");
  }
  if (!Number.isFinite(b)) {
    setError(num2El);
    errors.push("Второе число не является числом.");
  }
  if (op === "/" && b === 0) {
    setError(num2El);
    errors.push("Деление на ноль невозможно.");
  }

  if (errors.length) {
    showErrors(errors);
    return;
  }

  showErrors([]);

  let res;
  switch (op) {
    case "+":
      res = a + b;
      break;
    case "-":
      res = a - b;
      break;
    case "*":
      res = a * b;
      break;
    case "/":
      res = a / b;
      break;
  }

  const line = `${aRaw.trim()} ${op} ${bRaw.trim()} = ${res}`;
  history.push(line);
  if (history.length > MAX_LINES) history = history.slice(-MAX_LINES);

  renderHistory();
}

btnEl.addEventListener("click", calculate);

[num1El, num2El].forEach((el) => {
  el.addEventListener("keydown", (e) => {
    if (e.key === "Enter") calculate();
  });

  el.addEventListener("input", () => {
    clearError(el);
    if (
      !num1El.classList.contains("error") &&
      !num2El.classList.contains("error")
    ) {
      showErrors([]);
    }
  });
});
