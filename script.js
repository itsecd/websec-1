let lastResult = "";

let flag = 0;

function calculate() {
    let num1 = document.getElementById("num1").value.trim();
    let num2 = document.getElementById("num2").value.trim();
    let operator = document.getElementById("operator").value;
    let resultField = document.getElementById("result");
    let historyField = document.getElementById("history");
    
    if (lastResult && flag === 0) {
        let history = document.createElement("div");
        history.classList.add("history-item");
        history.textContent = lastResult;
        historyField.appendChild(history);
    }

    if (!num1 || !num2 || isNaN(num1) || isNaN(num2)) {
        resultField.innerHTML = "<b class='error'>Ошибка: Введите корректные числа!</b>";
        flag = 1;
        return;
    }
    
    num1 = parseFloat(num1);
    num2 = parseFloat(num2);

    switch (operator) {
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
            if (Math.abs(num2)<Number.EPSILON) {
                resultField.innerHTML = "<b class='error'>Ошибка: Деление на ноль!</b>";
                flag = 1;
                return;
            }
            result = num1 / num2;
            break;
        default:
            resultField.innerHTML = "<span class='error'>Ошибка: Некорректная операция!</span>";
            flag = 1;
            return;
    }
    resultField.innerHTML = `${num1} ${operator} ${num2} = ${result}`;
    lastResult = `${num1} ${operator} ${num2} = ${result}`;
    flag = 0;
}
