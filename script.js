function doCalculation() {
    var input1 = document.getElementById("number1");
    var input2 = document.getElementById("number2");
    var opSelect = document.getElementById("operation");
    var historyBox = document.getElementById("history-box");

    var err1 = document.getElementById("error-msg1");
    var err2 = document.getElementById("error-msg2");

    //Сброс предыдущих ошибок
    input1.classList.remove("invalid-input");
    input2.classList.remove("invalid-input");
    err1.style.display = "none";
    err2.style.display = "none";


    var val1 = input1.value.trim().replace(',', '.');
    var val2 = input2.value.trim().replace(',', '.');
    var hasError = false;

    if (val1 === "" || isNaN(val1)) {
        input1.classList.add("invalid-input");
        err1.style.display = "block";
        hasError = true;
    }
    if (val2 === "" || isNaN(val2)) {
        input2.classList.add("invalid-input");
        err2.style.display = "block";
        hasError = true;
    }

    if (hasError) return; 

    var n1 = parseFloat(val1);
    var n2 = parseFloat(val2);
    var op = opSelect.value;
    var result;

    switch (op) {
        case "+": result = n1 + n2; break;
        case "-": result = n1 - n2; break;
        case "*": result = n1 * n2; break;
        case "/": 
            if (n2 === 0) {
                input2.classList.add("invalid-input");
                err2.innerText = "Деление на ноль!";
                err2.style.display = "block";
                return;
            }
            result = n1 / n2; 
            break;
    }

    //до 4 знаков, если он дробный
    if (!Number.isInteger(result)) {
        result = result.toFixed(4);
    }

    // макс 5 записей
    if (historyBox.children.length >= 5) {
        historyBox.removeChild(historyBox.firstElementChild);
    }

    //новый элемент для результата
    var newLog = document.createElement("div");
    newLog.className = "history-item";
    newLog.innerText = n1 + " " + op + " " + n2 + " = " + result;

    // Добавляем в конец контейнера
    historyBox.appendChild(newLog);
}