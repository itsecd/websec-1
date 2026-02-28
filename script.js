const num1 = document.getElementById("num1");
const num2 = document.getElementById("num2");
const operationSelect = document.getElementById("operationSelect");
const calculateBtn = document.getElementById("calculateBtn");
const resultsDiv = document.getElementById("results");

const error1 = document.getElementById("error1");
const error2 = document.getElementById("error2");

function validateInput(input, errorElement) {
    const value = input.value.trim();

    if (value === "") {
        errorElement.textContent = "Поле не должно быть пустым";
        input.classList.add("error-input");
        return false;
    }

    if (!/^[-+]?\d+(\.\d+)?$/.test(value)) {
        errorElement.textContent = "Введите корректное число";
        input.classList.add("error-input");
        return false;
    }

    errorElement.textContent = "";
    input.classList.remove("error-input");
    return true;
}

function calculate() {
    const valid1 = validateInput(num1, error1);
    const valid2 = validateInput(num2, error2);

    if (!valid1 || !valid2) return;

    const a = parseFloat(num1.value);
    const b = parseFloat(num2.value);
    const op = operationSelect.value;

    if (op === "/" && b === 0) {
        error2.textContent = "Деление на ноль невозможно";
        num2.classList.add("error-input");
        return;
    }

    let result;

    switch (op) {
        case "+": result = a + b; break;
        case "-": result = a - b; break;
        case "*": result = a * b; break;
        case "/": result = a / b; break;
    }

    addToHistory(`${a} ${op} ${b} = ${result}`);
}

function addToHistory(text) {
    const oldResults = resultsDiv.querySelectorAll(".result-new");

    oldResults.forEach(el => {
        el.classList.remove("result-new");
        el.classList.add("result-old");
    });

    const div = document.createElement("div");
    div.classList.add("result-new");
    div.textContent = text;

    resultsDiv.appendChild(div);

    while (resultsDiv.children.length > 10) {
        resultsDiv.removeChild(resultsDiv.firstChild);
    }
}

calculateBtn.addEventListener("click", calculate);