const num1 = document.getElementById("num1");
const num2 = document.getElementById("num2");
const operation = document.getElementById("operation");
const history = document.getElementById("history");
const error = document.getElementById("error");
const button = document.getElementById("calculateButton");

let operations = [];

button.onclick = function () {

    error.textContent = "";

    num1.classList.remove("error");
    num2.classList.remove("error");

    let a = parseFloat(num1.value);
    let b = parseFloat(num2.value);

    if (isNaN(a)) {
        error.textContent = "Первое поле не содержит число";
        num1.classList.add("error");
        return;
    }

    if (isNaN(b)) {
        error.textContent = "Второе поле не содержит число";
        num2.classList.add("error");
        return;
    }

    let op = operation.value;
    let result = 0;

    if (op == "+") {
        result = a + b;
    }

    if (op == "-") {
        result = a - b;
    }

    if (op == "*") {
        result = a * b;
    }

    if (op == "/") {

        if (b == 0) {
            error.textContent = "Деление на ноль";
            return;
        }

        result = a / b;
    }

    let text = a + " " + op + " " + b + " = " + result;

    operations.push(text);

    if (operations.length > 5) {
        operations.shift();
    }

    showHistory();
}

function showHistory() {

    history.innerHTML = "";

    for (let i = operations.length - 1; i >= 0; i--) {

        let div = document.createElement("div");
        div.textContent = operations[i];

        if (i != operations.length - 1) {
            div.classList.add("old");
        }

        history.appendChild(div);
    }
}