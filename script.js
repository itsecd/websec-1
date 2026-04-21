(function() {
    "use strict";

    // Элементы DOM
    const firstInput = document.getElementById('first');
    const secondInput = document.getElementById('second');
    const operatorSelect = document.getElementById('operator');
    const calcBtn = document.getElementById('calcBtn');
    const historyLine = document.getElementById('historyLine');
    const currentLine = document.getElementById('currentLine');
    const errorTooltip = document.getElementById('errorTooltip');

    let previousExpression = '';

    // Функция показа всплывающей ошибки
    function showError(message, field) {
        // Снимаем подсветку с обоих полей
        firstInput.classList.remove('error');
        secondInput.classList.remove('error');
        
        // Подсвечиваем нужное поле
        field.classList.add('error');
        
        // Позиционируем подсказку
        const rect = field.getBoundingClientRect();
        errorTooltip.style.top = (rect.bottom + window.scrollY + 5) + 'px';
        errorTooltip.style.left = (rect.left + window.scrollX) + 'px';
        errorTooltip.textContent = message;
        errorTooltip.style.display = 'block';
        
        // Автоматически скрываем через 3 секунды
        setTimeout(() => {
            errorTooltip.style.display = 'none';
        }, 3000);
    }

    // Очистка ошибок
    function clearErrors() {
        firstInput.classList.remove('error');
        secondInput.classList.remove('error');
        errorTooltip.style.display = 'none';
    }

    // Получение чисел с валидацией
    function getNumbers() {
        const val1 = firstInput.value.trim();
        const val2 = secondInput.value.trim();
        
        if (val1 === '') {
            showError('Введите первое число', firstInput);
            return null;
        }
        if (val2 === '') {
            showError('Введите второе число', secondInput);
            return null;
        }
        
        const num1 = parseFloat(val1);
        const num2 = parseFloat(val2);
        
        if (isNaN(num1)) {
            showError('Первое число должно быть числом', firstInput);
            return null;
        }
        if (isNaN(num2)) {
            showError('Второе число должно быть числом', secondInput);
            return null;
        }
        
        return { num1, num2 };
    }

    // Вычисление результата
    function compute(num1, num2, operator) {
        switch (operator) {
            case 'add':    return num1 + num2;
            case 'subtract': return num1 - num2;
            case 'multiply': return num1 * num2;
            case 'divide':   return num1 / num2;
            default:         return NaN;
        }
    }

    // Обработчик клика по кнопке
    function onCalculate() {
        clearErrors();
        
        const numbers = getNumbers();
        if (!numbers) return;
        
        const { num1, num2 } = numbers;
        const operator = operatorSelect.value;
        
        // Проверка деления на ноль
        if (operator === 'divide' && num2 === 0) {
            showError('На ноль делить нельзя', secondInput);
            return;
        }
        
        const result = compute(num1, num2, operator);
        
        if (isNaN(result)) {
            showError('Ошибка при вычислении', firstInput);
            return;
        }
        
        // Округление до разумного количества знаков
        const rounded = Math.round(result * 1e10) / 1e10;
        
        // Определение символа операции для отображения
        let symbol;
        if (operator === 'add') symbol = '+';
        else if (operator === 'subtract') symbol = '-';
        else if (operator === 'multiply') symbol = '*';
        else if (operator === 'divide') symbol = '/';
        
        // Формирование строки в зависимости от ширины экрана
        const isMobile = window.innerWidth <= 600;
        let currentString;
        if (isMobile) {
            currentString = `${num1}<br>${symbol}<br>${num2}<br>= ${rounded}`;
        } else {
            currentString = `${num1} ${symbol} ${num2} = ${rounded}`;
        }
        
        // Обновление истории и текущего результата
        historyLine.innerHTML = previousExpression;
        currentLine.innerHTML = currentString;
        
        // Сохраняем текущее выражение как предыдущее для следующего раза
        previousExpression = currentString;
    }

    // Сброс подсветки при вводе
    function onInput() {
        this.classList.remove('error');
        if (!firstInput.classList.contains('error') && !secondInput.classList.contains('error')) {
            errorTooltip.style.display = 'none';
        }
    }

    // Обработка Enter
    function onKeyPress(e) {
        if (e.key === 'Enter') {
            calcBtn.click();
        }
    }

    // Привязка событий
    calcBtn.addEventListener('click', onCalculate);
    
    firstInput.addEventListener('input', onInput);
    secondInput.addEventListener('input', onInput);
    
    firstInput.addEventListener('keydown', onKeyPress);
    secondInput.addEventListener('keydown', onKeyPress);

    // При фокусе также убираем ошибку
    firstInput.addEventListener('focus', function() {
        this.classList.remove('error');
        errorTooltip.style.display = 'none';
    });
    secondInput.addEventListener('focus', function() {
        this.classList.remove('error');
        errorTooltip.style.display = 'none';
    });

})();