const num1Input = document.getElementById('num1');
const num2Input = document.getElementById('num2');
const operationSelect = document.getElementById('operation');
const calculateBtn = document.getElementById('calculate');
const historyDiv = document.getElementById('history');
const currentResultDiv = document.getElementById('currentResult');

let history = [
    '123 * 567 = 69741',
    '123 + 567 = 690'
];

function updateHistory() {
    historyDiv.innerHTML = history
        .map(item => `<div class="history-item dim">${item}</div>`)
        .join('');
}

function showError(inputElement, message) {
    inputElement.classList.add('error');
    
    const existingError = document.querySelector('.error-message');
    if (existingError) existingError.remove();
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    currentResultDiv.parentNode.insertBefore(errorDiv, currentResultDiv.nextSibling);
}

function clearErrors() {
    document.querySelectorAll('input').forEach(input => input.classList.remove('error'));
    const existingError = document.querySelector('.error-message');
    if (existingError) existingError.remove();
}

function validateNumber(value, inputElement) {
    if (value.trim() === '') {
        showError(inputElement, 'Поле не может быть пустым');
        return false;
    }
    const num = Number(value);
    if (isNaN(num)) {
        showError(inputElement, 'Введите корректное число');
        return false;
    }
    return true;
}

function calculate() {
    clearErrors();
    
    const num1Str = num1Input.value;
    const num2Str = num2Input.value;
    const operation = operationSelect.value;
    
    let isValid = true;
    
    if (!validateNumber(num1Str, num1Input)) isValid = false;
    if (!validateNumber(num2Str, num2Input)) isValid = false;
    
    if (!isValid) return;
    
    const num1 = Number(num1Str);
    const num2 = Number(num2Str);
    let result;
    let operationSymbol = operation;
    
    switch(operation) {
        case '+':
            result = num1 + num2;
            break;
        case '-':
            result = num1 - num2;
            break;
        case '*':
            result = num1 * num2;
            break;
        case '/':
            if (num2 === 0) {
                showError(num2Input, 'Деление на ноль невозможно');
                return;
            }
            result = num1 / num2;
            break;
        default:
            return;
    }
    
    result = Number.isInteger(result) ? result : Number(result.toFixed(2));
    
    const resultString = `${num1} ${operationSymbol} ${num2} = ${result}`;
    
    history.push(resultString);
    if (history.length > 5) history.shift();
    
    updateHistory();
    currentResultDiv.textContent = resultString;
}

function validateInput(e) {
    this.value = this.value.replace(/[^0-9.-]/g, '');
}

num1Input.addEventListener('input', validateInput);
num2Input.addEventListener('input', validateInput);

calculateBtn.addEventListener('click', calculate);

updateHistory();