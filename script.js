const num1Input = document.getElementById('num1');
const num2Input = document.getElementById('num2');
const operationSelect = document.getElementById('operation');
const calcBtn = document.getElementById('calc-btn');
const errorDiv = document.getElementById('error-message');
const resultsDiv = document.getElementById('results');

if (!num1Input || !num2Input || !operationSelect || !calcBtn || !errorDiv || !resultsDiv) {
    alert('Ошибка: не все элементы найдены на странице');
    throw new Error('Элементы не найдены');
}

calcBtn.onclick = calculate;

let history = [];

function isValidNumber(str) {
    if (str.trim() === '') return false;
    const normalized = str.replace(',', '.');
    return !isNaN(parseFloat(normalized)) && isFinite(normalized);
}

function calculate() {
    num1Input.classList.remove('error');
    num2Input.classList.remove('error');
    errorDiv.innerHTML = '';

    let val1 = num1Input.value.trim();
    let val2 = num2Input.value.trim();

    if (val1 === '' && val2 === '') {
        num1Input.classList.add('error');
        num2Input.classList.add('error');
        errorDiv.innerHTML = 'оба поля пустые';
        return;
    }
    if (val1 === '') {
        num1Input.classList.add('error');
        errorDiv.innerHTML = 'введите первое число';
        return;
    }
    if (val2 === '') {
        num2Input.classList.add('error');
        errorDiv.innerHTML = 'введите второе число';
        return;
    }

    if (!isValidNumber(val1) && !isValidNumber(val2)) {
        num1Input.classList.add('error');
        num2Input.classList.add('error');
        errorDiv.innerHTML = 'оба значения - не числа';
        return;
    }
    if (!isValidNumber(val1)) {
        num1Input.classList.add('error');
        errorDiv.innerHTML = 'первое значение не является числом';
        return;
    }
    if (!isValidNumber(val2)) {
        num2Input.classList.add('error');
        errorDiv.innerHTML = 'второе значение не является числом';
        return;
    }

    const a = parseFloat(val1.replace(',', '.'));
    const b = parseFloat(val2.replace(',', '.'));
    const op = operationSelect.value;

    if (op === '/' && b === 0) {
        num2Input.classList.add('error');
        errorDiv.innerHTML = 'деление на ноль невозможно';
        return;
    }

    let result;
    switch(op) {
        case '+': result = a + b; break;
        case '-': result = a - b; break;
        case '*': result = a * b; break;
        case '/': result = a / b; break;
        default: 
            errorDiv.innerHTML = 'неизвестная операция';
            return;
    }

    if (!Number.isInteger(result)) {
        result = Math.round(result * 1000000) / 1000000;
    }

    history.unshift(a + ' ' + op + ' ' + b + ' = ' + result);
    if (history.length > 5) history.pop();

    let html = '';
    for (let i = 0; i < history.length; i++) {
        html += '<div class="history-item">' + history[i] + '</div>';
    }
    resultsDiv.innerHTML = html;
}

num1Input.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') calculate();
});

num2Input.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') calculate();
});