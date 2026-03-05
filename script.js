const num1Input = document.getElementById('num1');
const num2Input = document.getElementById('num2');
const operatorSelect = document.getElementById('operator');
const calculateBtn = document.getElementById('calculate');
const resultPrev = document.getElementById('prev');
const result = document.getElementById('result');

function calculate() {
    const num1 = parseFloat(num1Input.value);
    const num2 = parseFloat(num2Input.value);
    const operator = operatorSelect.value;
    
    if (isNaN(num1) || isNaN(num2)) {
        const prevResult = result.textContent;
        resultPrev.textContent = prevResult;
        result.textContent = 'Ошибка: введите числа';
        resultPale.textContent = '';
        return;
    }
    
    let resultValue;
    switch(operator) {
        case '+':
            resultValue = num1 + num2;
            break;
        case '-':
            resultValue = num1 - num2;
            break;
        case '*':
            resultValue = num1 * num2;
            break;
        case '/':
            if (num2 === 0) {
                const prevResult = result.textContent;
                resultPrev.textContent = prevResult;
                result.textContent = 'Ошибка: деление на 0';
                resultPale.textContent = '';
                return;
            }
            resultValue = num1 / num2;
            break;
        default:
            resultValue = 'Ошибка';
    }

    const prevResult = result.textContent;
    resultPrev.textContent = prevResult;
    result.textContent = `${num1} ${operator} ${num2} = ${resultValue}`;
}

calculateBtn.addEventListener('click', calculate);

num2Input.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') calculate();
});
