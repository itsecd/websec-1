function calculate(a, b, op) {
  switch (op) {
    case "+":
      return a + b;

    case "-":
      return a - b;

    case "*":
      return a * b;

    case "/":
      return a / b;

    default:
      return NaN;
  }
}

const historyLines = [];
const HISTORY_LIMIT = 5;

function addToHistory(line) {
  historyLines.push(line);
  while (historyLines.length > HISTORY_LIMIT) historyLines.shift();
}

function displayHistory() {
  const results = document.getElementById("results");

  if (historyLines.length === 0) {
    results.textContent = "Результат";
    return;
  }

  results.innerHTML = "";

  historyLines.forEach((line, i) => {
    const row = document.createElement("div");
    row.textContent = line;

    const age = historyLines.length - 1 - i;
    row.style.opacity = age === 0 ? "1" : "0.5";

    results.appendChild(row);
  });
}

function showError(inputId, errorId, message) {
  const input = document.getElementById(inputId);
  const error = document.getElementById(errorId);

  if (input) {
    input.classList.add("input-error");
    input.style.border = "3px double red"
  }
  if (error) error.textContent = message;
}

function clearErrors() {
  removeError("value1", "err1");
  removeError("value2", "err2");
}

function removeError(inputId, errorId) {
  const input = document.getElementById(inputId);
  const error = document.getElementById(errorId);

  if (input) {
    input.classList.add("input-error");
    input.style.border = "1px dashed red"
  }
  if (error) error.textContent = "";
}

function buttonClicked() {
  clearErrors();

  const a = getValue("value1", "err1");
  const b = getValue("value2", "err2");
  const op = document.getElementById("operation").value;

  if (a === null || b === null) return;

  if (op === "/" && b === 0) {
    showError("value2", "err2", "Деление на 0!");
    return;
  }

  const result = calculate(a, b, op);
  const line = `${a} ${op} ${b} = ${result}`;

  addToHistory(line);
  displayHistory();
}

function getValue(inputId, errorId) {
  const text = document.getElementById(inputId).value.trim().replace(",", ".");
  const num = Number(text);

  if (text === "" || Number.isNaN(num)) {
    showError(inputId, errorId, "Введите число");
    return null;
  }
  return num;
}