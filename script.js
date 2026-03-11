let currentValue = "";
let previousValue = "";

document.getElementById("calcBtn").addEventListener("click", function () {
  const num1Input = document.getElementById("num1");
  const num2Input = document.getElementById("num2");
  const operationSelect = document.getElementById("operation");
  const newResultDiv = document.querySelector(".new");

  num1Input.classList.remove("error");
  num2Input.classList.remove("error");
  newResultDiv.classList.remove("error-text");

  const val1 = num1Input.value;
  const val2 = num2Input.value;
  const op = operationSelect.value;

  const number1 = parseFloat(val1);
  const number2 = parseFloat(val2);

  let err1 = checkInput(val1);
  let err2 = checkInput(val2);

  if (op === "/" && !err2) {
    if (number2 === 0) {
      err2 = "Ошибка: деление на ноль невозможно";
    }
  }
  if (err1 || err2) {
    showInputError(err1, err2);
    return;
  }

  let result;
  let resultStr;

  switch (op) {
    case "+":
      result = number1 + number2;
      break;
    case "-":
      result = number1 - number2;
      break;
    case "*":
      result = number1 * number2;
      break;
    case "/":
      result = number1 / number2;
      break;
  }

  resultStr = `${number1} ${op} ${number2} = ${parseFloat(result.toFixed(4))}`;

  showResult(resultStr);
});

function checkInput(value) {
  if (value === "") return "Ошибка: поле не заполнено";
  else if (isNaN(parseFloat(value))) return "Ошибка: некорректный ввод";
  else if (!isFinite(parseFloat(value))) return "Ошибка: слишком большое число";
  else return null;
}

function showInputError(err1, err2) {
  const num1Input = document.getElementById("num1");
  const num2Input = document.getElementById("num2");
  const oldResultDiv = document.querySelector(".old");
  const newResultDiv = document.querySelector(".new");

  if (err1) {
    num1Input.classList.add("error");
  }
  if (err2) {
    num2Input.classList.add("error");
  }

  if (err1 && err2) {
    newResultDiv.textContent =
      "Первое поле: " + err1 + "\n" + "Второе поле: " + err2;
  } else if (err1) {
    newResultDiv.textContent = "Первое поле: " + err1;
  } else if (err2) {
    newResultDiv.textContent = "Второе поле: " + err2;
  }
  newResultDiv.classList.add("error-text");

  if (currentValue) {
    previousValue = currentValue;
    currentValue = "";
  }

  oldResultDiv.textContent = previousValue;
}

function showResult(result) {
  const oldResultDiv = document.querySelector(".old");
  const newResultDiv = document.querySelector(".new");

  if (currentValue) {
    previousValue = currentValue;
  }
  currentValue = result;

  oldResultDiv.textContent = previousValue;
  newResultDiv.textContent = currentValue;
}
