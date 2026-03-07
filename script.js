document.addEventListener('DOMContentLoaded', function () {
    var num1Input = document.getElementById('num1');
    var num2Input = document.getElementById('num2');
    var operationSelect = document.getElementById('operation');
    var calculateBtn = document.getElementById('calculate');
    var resultDiv = document.getElementById('result');
    var historyDiv = document.getElementById('history');
    var error1Span = document.getElementById('error1');
    var error2Span = document.getElementById('error2');

    var history = [];

    var operationSymbols = {
        '+': '+',
        '-': '−',
        '*': '×',
        '/': '÷'
    };

    function validateNumber(value) {
        if (value.trim() === '') {
            return { valid: false, error: 'Поле не может быть пустым' };
        }
        var num = Number(value.replace(',', '.'));
        if (isNaN(num)) {
            return { valid: false, error: 'Введите корректное число' };
        }
        return { valid: true, value: num };
    }

    function clearError(input, errorSpan) {
        input.classList.remove('calculator__input--error');
        errorSpan.textContent = '';
    }

    function setError(input, errorSpan, message) {
        input.classList.add('calculator__input--error');
        errorSpan.textContent = message;
    }

    function calculate() {
        clearError(num1Input, error1Span);
        clearError(num2Input, error2Span);

        var v1 = validateNumber(num1Input.value);
        var v2 = validateNumber(num2Input.value);
        var hasError = false;

        if (!v1.valid) {
            setError(num1Input, error1Span, v1.error);
            hasError = true;
        }
        if (!v2.valid) {
            setError(num2Input, error2Span, v2.error);
            hasError = true;
        }
        if (hasError) return;

        var a = v1.value;
        var b = v2.value;
        var op = operationSelect.value;
        var result;

        switch (op) {
            case '+': result = a + b; break;
            case '-': result = a - b; break;
            case '*': result = a * b; break;
            case '/':
                if (b === 0) {
                    setError(num2Input, error2Span, 'Деление на ноль');
                    return;
                }
                result = a / b;
                break;
        }

        result = Math.round(result * 1e10) / 1e10;

        var symbol = operationSymbols[op];
        var expression = a + ' ' + symbol + ' ' + b + ' = ' + result;

        history.push(expression);
        if (history.length > 5) {
            history.shift();
        }

        historyDiv.innerHTML = '';
        for (var i = 0; i < history.length - 1; i++) {
            var line = document.createElement('div');
            line.textContent = history[i];
            historyDiv.appendChild(line);
        }

        resultDiv.textContent = expression;
        resultDiv.classList.remove('calculator__result--placeholder');
    }

    calculateBtn.addEventListener('click', calculate);

    num1Input.addEventListener('input', function () {
        clearError(num1Input, error1Span);
    });

    num2Input.addEventListener('input', function () {
        clearError(num2Input, error2Span);
    });

    num1Input.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') calculate();
    });

    num2Input.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') calculate();
    });

    resultDiv.classList.add('calculator__result--placeholder');
});
