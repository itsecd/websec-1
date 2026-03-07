const btn = document.getElementById('calc-btn');
const num1Input = document.getElementById('num1');
const num2Input = document.getElementById('num2');
const operationSelect = document.getElementById('operation');
const historyDiv = document.getElementById('history');
const currentResultDiv = document.getElementById('current-result');
const error1Div = document.getElementById('error1');
const error2Div = document.getElementById('error2');

let historyArray = [];

// Функция для очистки ошибок
function clearErrors() {
    num1Input.classList.remove('error');
    num2Input.classList.remove('error');
    error1Div.textContent = '';
    error2Div.textContent = '';
}

// Валидация числа
function validateInput(inputElement, errorElement) {
    const value = inputElement.value.trim();
    if (value === '') {
        inputElement.classList.add('error');
        errorElement.textContent = 'Поле не может быть пустым';
        return null;
    }
    
    const normalizedValue = value.replace(',', '.');
    const number = parseFloat(normalizedValue);

    if (isNaN(number) || !isFinite(number)) {
        inputElement.classList.add('error');
        errorElement.textContent = 'Введите корректное число';
        return null;
    }

    return number;
}

btn.addEventListener('click', () => {
    clearErrors();

    const n1 = validateInput(num1Input, error1Div);
    const n2 = validateInput(num2Input, error2Div);
    const op = operationSelect.value;

    let hasError = false;

    // Проверка на деление на ноль
    if (op === '/' && n2 === 0) {
        num2Input.classList.add('error');
        error2Div.textContent = 'Деление на ноль невозможно';
        hasError = true;
    }

    if (n1 === null || n2 === null || hasError) {
        return; 
    }

    let result = 0;
    switch (op) {
        case '+': result = n1 + n2; break;
        case '-': result = n1 - n2; break;
        case '*': result = n1 * n2; break;
        case '/': result = n1 / n2; break;
    }

    result = Math.round(result * 10000) / 10000;

    const operationString = `${n1} ${op} ${n2} = ${result}`;

    // Добавляем текущий результат в историю перед тем, как вычислить новый
    if (currentResultDiv.textContent !== '') {
        historyArray.push(currentResultDiv.textContent);
    }
    
    // Оставляем только последние 2-3 операции в истории для красоты
    if (historyArray.length > 2) {
        historyArray.shift(); 
    }

    // Обновляем интерфейс
    historyDiv.innerHTML = historyArray.join('<br>');
    currentResultDiv.textContent = operationString;
});