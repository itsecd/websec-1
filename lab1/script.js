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
let currentResult = '123 * 567 = 69741';

function updateDisplay() {
    historyDiv.innerHTML = history
        .map(item => `<div class="history-item">${item}</div>`)
        .join('');
    currentResultDiv.textContent = currentResult;
}

function showError(input, message) {
    input.classList.add('error');
    const oldMsg = document.querySelector('.error-message');
    if (oldMsg) oldMsg.remove();
    const msg = document.createElement('div');
    msg.className = 'error-message';
    msg.textContent = message;
    currentResultDiv.parentNode.insertBefore(msg, currentResultDiv);
}

function clearErrors() {
    document.querySelectorAll('input').forEach(input => input.classList.remove('error'));
    const oldMsg = document.querySelector('.error-message');
    if (oldMsg) oldMsg.remove();
}

function validateNumber(value, input) {
    if (value === '') {
        showError(input, 'Введите число');
        return false;
    }
    return true;
}

calculateBtn.addEventListener('click', () => {
    clearErrors();
    
    const num1 = num1Input.value;
    const num2 = num2Input.value;
    const operation = operationSelect.value;
    
    const isValid = validateNumber(num1, num1Input) && validateNumber(num2, num2Input);
    
    if (!isValid) return;
    
    const a = Number(num1);
    const b = Number(num2);
    let result;
    
    switch(operation) {
        case '+': result = a + b; break;
        case '-': result = a - b; break;
        case '*': result = a * b; break;
        case '/': 
            if (b === 0) {
                showError(num2Input, 'На ноль делить нельзя');
                return;
            }
            result = a / b;
            break;
    }
    
    result = Number.isInteger(result) ? result : Number(result.toFixed(2));
    
    const newEntry = `${a} ${operation} ${b} = ${result}`;
    
    history.push(newEntry);
    if (history.length > 3) history.shift();
    currentResult = newEntry;
    
    updateDisplay();
});

updateDisplay();