const firstNumb = document.getElementById("num1");
const secNumb = document.getElementById("num2");
const operation = document.getElementById("operation");
const button = document.getElementById("calculateBut");
const result = document.getElementById("result");
const errorMessage = document.getElementById("errMess");

const clearErrors = () => {
    errorMessage.textContent = "";
    firstNumb.style.border = "";
    secNumb.style.border = "";
};

const showError = (msg) => {
    errorMessage.textContent = msg;
    errorMessage.style.color = "red";
};

const calculate = () => {
    clearErrors();

    const fnumb = Number(firstNumb.value);
    const snumb = Number(secNumb.value);
    const sign = operation.value;

    if (isNaN(fnumb) || isNaN(snumb)) {
        showError("Введите корректные числа");
        firstNumb.style.border = "2px solid red";
        secNumb.style.border = "2px solid red";
        return;
    }

    let res;

    switch (sign) {
        case "+":
            res = fnumb + snumb;
            break;
        case "-":
            res = fnumb - snumb;
            break;
        case "*":
            res = fnumb * snumb;
            break;
        case "/":
            if (snumb === 0) {
                showError("Нельзя делить на ноль");
                secNumb.style.border = "2px solid red";
                return;
            }
            res = fnumb / snumb;
            break;
        default:
            showError("Выберите операцию");
            return;
    }

    result.textContent = `= ${res}`;
};

button.addEventListener("click", calculate);