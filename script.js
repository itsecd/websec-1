const operand1 = document.getElementById("operand1");
const operand2 = document.getElementById("operand2");
const operation = document.getElementById("operation");
const calculateBtn = document.getElementById("calculate");
const resultsDiv = document.getElementById("results");

const error1 = document.getElementById("error1");
const error2 = document.getElementById("error2");

const elementsOk = operand1 && operand2 && operation && calculateBtn && resultsDiv && error1 && error2;

const MAX_HISTORY = 3;

function validateInput(input, errorElement, emptyMessage) {
    const value = input.value.trim();

    if (value === "") {
        errorElement.textContent = emptyMessage;
        input.classList.add("error");
        return false;
    }

    if (isNaN(value)) {
        errorElement.textContent = "Введите корректное число";
        input.classList.add("error");
        return false;
    }

    errorElement.textContent = "";
    input.classList.remove("error");
    return true;
}

function calculate() {
    if (!elementsOk) {
        console.error("Не все элементы формы найдены в DOM");
        return;
    }

    const isValid1 = validateInput(operand1, error1, "Первое поле не должно быть пустым");
    const isValid2 = validateInput(operand2, error2, "Второе поле не должно быть пустым");

    if (!isValid1 || !isValid2) return;

    const num1 = parseFloat(operand1.value);
    const num2 = parseFloat(operand2.value);
    const op = operation.value;

    if (op === "/" && num2 === 0) {
        error2.textContent = "Деление на ноль запрещено";
        operand2.classList.add("error");
        return;
    }

    let result;

    switch (op) {
        case "+":
            result = num1 + num2;
            break;
        case "-":
            result = num1 - num2;
            break;
        case "*":
            result = num1 * num2;
            break;
        case "/":
            result = num1 / num2;
            break;
        default:
            return;
    }

    const expression = `${num1} ${op} ${num2} = ${result}`;

    const div = document.createElement("div");
    div.textContent = expression;
    div.classList.add("current-result");

    const oldCurrent = resultsDiv.querySelector(".current-result");
    if (oldCurrent) {
        oldCurrent.classList.remove("current-result");
        oldCurrent.classList.add("history-item");
    }

    resultsDiv.prepend(div);

    let items = Array.from(resultsDiv.children).filter(
        (node) => node.nodeType === Node.ELEMENT_NODE
    );
    while (items.length > MAX_HISTORY) {
        const last = items[items.length - 1];
        resultsDiv.removeChild(last);
        items = items.slice(0, -1);
    }
}

if (elementsOk) {
    calculateBtn.addEventListener("click", calculate);
}
