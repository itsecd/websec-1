document.addEventListener('DOMContentLoaded', () => {
    
    const num1Input = document.getElementById('num1');
    const num2Input = document.getElementById('num2');
    const operationSelect = document.getElementById('operation');
    const calculateBtn = document.getElementById('calculateBtn');
    const resultDiv = document.getElementById('result');
    const errorDiv = document.getElementById('error');

    calculateBtn.addEventListener('click', () => {
        errorDiv.textContent = '';

        const val1 = num1Input.value.trim();
        const val2 = num2Input.value.trim();
        const op = operationSelect.value;

        if (val1 === '' || val2 === '') {
            errorDiv.textContent = 'Ошибка: Пожалуйста, введите оба числа.';
            return;
        }

        const n1 = parseFloat(val1);
        const n2 = parseFloat(val2);

        if (isNaN(n1) || isNaN(n2)) {
            errorDiv.textContent = 'Ошибка: Введите корректные числа (не буквы).';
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
                    errorDiv.textContent = 'Ошибка: На ноль делить нельзя!';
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
            resultDiv.style.display = 'flex';
        }
    });

    num1Input.addEventListener('input', () => errorDiv.textContent = '');
    num2Input.addEventListener('input', () => errorDiv.textContent = '');
});