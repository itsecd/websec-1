document.addEventListener('DOMContentLoaded', () => {
    
    const num1Input = document.getElementById('num1');
    const num2Input = document.getElementById('num2');
    const operationSelect = document.getElementById('operation');
    const calculateBtn = document.getElementById('calculateBtn');
    const resultDiv = document.getElementById('result');
    const errorDiv = document.getElementById('error');

    if (!num1Input || !num2Input || !operationSelect || !calculateBtn || !resultDiv || !errorDiv) {
        console.error('Ошибка: не все элементы калькулятора найдены на странице');
        const errorMessage = document.createElement('div');
        errorMessage.style.color = 'red';
        errorMessage.style.textAlign = 'center';
        errorMessage.style.padding = '20px';
        errorMessage.textContent = 'Ошибка загрузки калькулятора. Проверьте HTML-разметку.';
        document.body.appendChild(errorMessage);
        return; 
    }

    function showError(message) {
        errorDiv.textContent = message;
        errorDiv.style.display = 'block';
        resultDiv.style.display = 'none';
    }

    function hideError() {
        errorDiv.textContent = '';
        errorDiv.style.display = 'none';
        resultDiv.style.display = 'flex';
    }

    calculateBtn.addEventListener('click', () => {
        hideError();

        const val1 = num1Input.value.trim();
        const val2 = num2Input.value.trim();
        const op = operationSelect.value;

        if (val1 === '' || val2 === '') {
            showError('Ошибка: Пожалуйста, введите оба числа.');
            return;
        }

        const n1 = parseFloat(val1);
        const n2 = parseFloat(val2);

        if (isNaN(n1) || isNaN(n2)) {
            showError('Ошибка: Введите корректные числа (не буквы).');
            return;
        }

        let result = 0;
        let hasError = false;

        switch (op) {
            case '+':
                result = n1 + n2;
                break;
            case '-':
                result = n1 - n2;
                break;
            case '*':
                result = n1 * n2;
                break;
            case '/':
                if (n2 === 0) {
                    showError('Ошибка: На ноль делить нельзя!');
                    hasError = true;
                } else {
                    result = n1 / n2;
                }
                break;
        }

        if (!hasError) {
            const formattedResult = Math.round(result * 10000) / 10000;
            
            const oldResults = resultDiv.querySelectorAll('div');
            oldResults.forEach(div => {
                div.classList.remove('new-calc');
                div.classList.add('old-calc');
            });
            
            const newResultDiv = document.createElement('div');
            newResultDiv.classList.add('new-calc');
            newResultDiv.textContent = `${n1} ${op} ${n2} = ${formattedResult}`;
            
            resultDiv.appendChild(newResultDiv);
        }
    });

    num1Input.addEventListener('input', () => {
        hideError();
    });
    
    num2Input.addEventListener('input', () => {
        hideError();
    });
});