document.addEventListener('DOMContentLoaded', function() 
{
    const input1 = document.querySelector('#input1');
    const input2 = document.querySelector('#input2');
    const operation = document.querySelector('#operation');
    const button = document.querySelector('#button');
    const result = document.querySelector('#result');

    if (!input1 || !input2 || !operation || !button || !result) {
        console.error('Ошибка: не все элементы найдены на странице!');
        return;
    }

    let previousResult = null;

    button.addEventListener('click', function(){
        const number1 = Number(input1.value);
        const number2 = Number(input2.value);
        const op = operation.value;

        let resultValue;

        switch (op) {
            case '+':
                resultValue = number1 + number2;
                break;
            case '-':
                resultValue = number1 - number2;
                break;
            case '*':
                resultValue = number1 * number2;
                break;
            case '/':
                if (number2 === 0) {
                    result.innerHTML = `<div class="current-result">Ошибка: деление на ноль!!!</div>`;
                    previousResult = null; 
                    return;
                }
                resultValue = number1 / number2;
                break;
        }

        const currentCalculation = `${number1} ${op} ${number2} = ${resultValue}`;

        if (previousResult) {
            result.innerHTML = `
                <div class="prev-result">${previousResult}</div>
                <div class="current-result">${currentCalculation}</div>
            `;
        } else {
            result.innerHTML = `<div class="current-result">${currentCalculation}</div>`;
        }

        previousResult = currentCalculation;
    });
});
