document.addEventListener('DOMContentLoaded', function() {
    const num1Input = document.getElementById('num1');
    const num2Input = document.getElementById('num2');
    const operationSelect = document.getElementById('operation');
    const calculateBtn = document.getElementById('calculate');
    const historyContainer = document.getElementById('historyContainer');
    const historyItem = document.getElementById('historyItem');
    const currentResultDiv = document.getElementById('currentResult');

    if (!num1Input || !num2Input || !operationSelect || !calculateBtn || !historyContainer || !historyItem || !currentResultDiv) {
        console.error('Ошибка: не все элементы найдены на странице');
        return;
    }

    let lastHistory = '123 * 567 = 69741';
    let currentResult = '123 * 567 = 69741';

    function showError(input, message) {
        input.classList.add('error');
        const oldMsg = document.querySelector('.error-message');
        if (oldMsg) oldMsg.remove();
        const msg = document.createElement('div');
        msg.className = 'error-message';
        msg.textContent = message;
        historyContainer.parentNode.insertBefore(msg, historyContainer.nextSibling);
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

    calculateBtn.addEventListener('click', function() {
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
        
        lastHistory = currentResult;
        currentResult = newEntry;
        
        historyItem.textContent = lastHistory;
        currentResultDiv.textContent = currentResult;
    });
});