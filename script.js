document.addEventListener('DOMContentLoaded', function() {
    const num1Input = document.getElementById('num1');
    const num2Input = document.getElementById('num2');
    const operationSelect = document.getElementById('operation');
    const calculateBtn = document.getElementById('calculateBtn');
    const previousOpDiv = document.getElementById('previousOp');
    const currentResultDiv = document.getElementById('currentResult');

    let previousOperation = loadPreviousOperation();
    previousOpDiv.textContent = previousOperation || '';

    function savePreviousOperation(opText) {
        try {
            if (opText) {
                localStorage.setItem('previousOperation', opText);
            } else {
                localStorage.removeItem('previousOperation');
            }
        } catch (e) {
            console.warn('Не удалось сохранить предыдущую операцию', e);
        }
    }

    function loadPreviousOperation() {
        try {
            return localStorage.getItem('previousOperation') || '';
        } catch (e) {
            console.warn('Не удалось загрузить предыдущую операцию', e);
            return '';
        }
    }

    function isValidNumber(str) {
        if (str.trim() === '') return false;
        const num = Number(str);
        return !isNaN(num) && isFinite(num);
    }

    function clearErrors() {
        num1Input.classList.remove('error');
        num2Input.classList.remove('error');
    }

    function showError(message) {
        currentResultDiv.textContent = message;
        currentResultDiv.classList.add('error-text');
    }

    function calculate() {
        num1Input.classList.remove('error');
        num2Input.classList.remove('error');

        const num1Str = num1Input.value;
        const num2Str = num2Input.value;
        const operation = operationSelect.value;

        let hasError = false;
        if (!isValidNumber(num1Str)) {
            num1Input.classList.add('error');
            hasError = true;
        }
        if (!isValidNumber(num2Str)) {
            num2Input.classList.add('error');
            hasError = true;
        }

        if (hasError) {
            showError('Ошибка: некорректный ввод');
            return;
        }

        const num1 = Number(num1Str);
        const num2 = Number(num2Str);
        let result;

        switch (operation) {
            case '+': result = num1 + num2; break;
            case '-': result = num1 - num2; break;
            case '*': result = num1 * num2; break;
            case '/':
                if (num2 === 0) {
                    num2Input.classList.add('error');
                    showError('Ошибка: деление на ноль');
                    return;
                }
                result = num1 / num2;
                break;
            default: return;
        }

        if (typeof result === 'number' && !Number.isInteger(result)) {
            result = result.toFixed(10).replace(/\.?0+$/, '');
        }

        const currentFullOp = `${num1} ${operation} ${num2} = ${result}`;

        if (currentResultDiv.textContent && !currentResultDiv.classList.contains('error-text')) {
            previousOperation = currentResultDiv.textContent;
            previousOpDiv.textContent = previousOperation;
            savePreviousOperation(previousOperation);
        } else {

        }
        currentResultDiv.textContent = currentFullOp;
        currentResultDiv.classList.remove('error-text');
    }

    calculateBtn.addEventListener('click', calculate);
    num1Input.addEventListener('input', function() {
        num1Input.classList.remove('error');
    });
    num2Input.addEventListener('input', function() {
        num2Input.classList.remove('error');
    });
    operationSelect.addEventListener('change', function() {
        num1Input.classList.remove('error');
        num2Input.classList.remove('error');
    });
});