const form = document.getElementById("calculator-form");
const firstNumberInput = document.getElementById("first-number");
const secondNumberInput = document.getElementById("second-number");
const operationSelect = document.getElementById("operation");
const resultOutput = document.getElementById("result-output");
const formMessage = document.getElementById("form-message");
const firstError = document.getElementById("first-number-error");
const secondError = document.getElementById("second-number-error");

function clearMessages() {
  firstError.textContent = "";
  secondError.textContent = "";
  formMessage.textContent = "";
}

function calculate(a, b, operation) {
  if (operation === "+") return a + b;
  if (operation === "-") return a - b;
  if (operation === "*") return a * b;
  return a / b;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  clearMessages();

  const firstValue = firstNumberInput.value.trim().replace(",", ".");
  const secondValue = secondNumberInput.value.trim().replace(",", ".");
  const firstNumber = Number(firstValue);
  const secondNumber = Number(secondValue);

  if (firstValue === "" || Number.isNaN(firstNumber)) {
    firstError.textContent = "Введите число.";
    return;
  }

  if (secondValue === "" || Number.isNaN(secondNumber)) {
    secondError.textContent = "Введите число.";
    return;
  }

  if (operationSelect.value === "/" && secondNumber === 0) {
    secondError.textContent = "На ноль делить нельзя.";
    return;
  }

  resultOutput.textContent = calculate(firstNumber, secondNumber, operationSelect.value);
});
