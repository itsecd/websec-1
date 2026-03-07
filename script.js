const num1 = document.getElementById('num1');
const num2 = document.getElementById('num2');
const operation = document.getElementById('operation');
const button = document.getElementById('button');
const historyArea = document.getElementById('historyArea');
const currentResult = document.getElementById('currentResult');

if (!num1 || !num2 || !operation || !button || !historyArea || !currentResult) {
    console.error('Ошибка: не все элементы найдены на странице!');
    throw new Error('Элементы не найдены');
}

let lastOperation = '';

function clearErrors() {
    num1.classList.remove('error');
    num2.classList.remove('error');
}

function validateInputs(value1, value2) {
    let isValid = true;

    if (value1 === '') {
        num1.classList.add('error');
        isValid = false;
    }

    if (value2 === '') {
        num2.classList.add('error');
        isValid = false;
    }

    return isValid;
}

function calculate(a, b, op) {
    let result;
    let error = false;

    switch(op) {
        case '+':
            result = a + b;
            break;
        case '-':
            result = a - b;
            break;
        case '*':
            result = a * b;
            break;
        case '/':
            if (b === 0) {
                num2.classList.add('error');
                error = true;
            } else {
                result = a / b;
            }
            break;
    }

    return { result, error };
}

function updateDisplay(operationString, hasError, errorMessage) {
    if (hasError) {
        currentResult.textContent = errorMessage;
        return;
    }

    if (lastOperation !== '') {
        historyArea.textContent = lastOperation;
    }

    lastOperation = operationString;

    currentResult.textContent = operationString;
}

function handleCalculate() {
    clearErrors();

    const value1 = num1.value;
    const value2 = num2.value;
    const op = operation.value;

    if (!validateInputs(value1, value2)) {
        currentResult.textContent = 'Ошибка: заполните все поля';
        return;
    }

    const a = Number(value1);
    const b = Number(value2);

    const { result, error } = calculate(a, b, op);

    if (error) {
        updateDisplay('', true, 'Ошибка: деление на ноль');
        return;
    }

    const operationString = value1 + ' ' + op + ' ' + value2 + ' = ' + result;

    updateDisplay(operationString, false, '');
}

button.addEventListener('click', handleCalculate);
