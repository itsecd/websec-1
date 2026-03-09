document.addEventListener('DOMContentLoaded', function() {
    const operand1 = document.getElementById('operand1');
    const operand2 = document.getElementById('operand2');
    const operator_button = document.getElementById('operator-button');
    const calculateBtn = document.getElementById('calculate-button');
    const resultField = document.getElementById('result-field');
    let history = [];
    
    function calculate() {
        let val1 = operand1.value.replace(',', '.');
        let num1 = parseFloat(val1);

        let val2 = operand2.value.replace(',', '.');
        let num2 = parseFloat(val2);

        let operator = operator_button.value;

        if (isNaN(num1) || isNaN(num2)) {
            resultField.innerHTML = '<div class="current-result">ошибка: введены недопустимые символы</div>';
            return;
        }
        if (num2 === 0 && operator === '/') {
            resultField.innerHTML = '<div class="current-result">ошибка: деление на 0</div>';
            return;
        }

        let result;
        switch (operator) {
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
                result = num1 / num2;
                break;
        }
        
        result = Math.round(result * 100) / 100;
        
        let currentExample = `${val1} ${operator} ${val2} = ${result}`;
        
        history.push(currentExample);
        
        if (history.length > 2) {
            history.shift();
        }
        
        resultField.innerHTML = '';
        
        if (history.length === 2) {
            let prevDiv = document.createElement('div');
            prevDiv.className = 'previous-result';
            prevDiv.textContent = history[0];
            resultField.appendChild(prevDiv);
        }
        
        let currentDiv = document.createElement('div');
        currentDiv.className = 'result';
        currentDiv.textContent = history[history.length - 1];
        resultField.appendChild(currentDiv);
    }
    
    calculateBtn.addEventListener('click', calculate);
});