let lastOperation = '';


function calculate() {
    let num1 = document.getElementById('num1').value.trim();
    let num2 = document.getElementById('num2').value.trim();
    let operation = document.getElementById('operation').value;
    let resultField = document.getElementById('result');
    let errorField = document.getElementById('error');
    let historyField = document.getElementById('history');

    if (!/^\d+(\.\d+)?$/.test(num1) || !/^\d+(\.\d+)?$/.test(num2)) {
        errorField.textContent = 'Введите корректные числа';
        resultField.value = '';
        return;
    }

    let n1 = parseFloat(num1);
    let n2 = parseFloat(num2);
    let result = '';

    switch (operation) {
        case '+': result = n1 + n2; break;
        case '-': result = n1 - n2; break;
        case '*': result = n1 * n2; break;
        case '/': result = n2 !== 0 ? n1 / n2 : 'Ошибка: деление на ноль'; break;
    }

    let output = '';
    if (lastOperation) {
        output += `<p style="color: rgb(208,172,130); margin: 0;">${lastOperation}</p>`;
    }

    output += `<p style="margin: 0;">${n1} ${operation} ${n2} = ${result}</p>`;

    lastOperation = `${n1} ${operation} ${n2} = ${result}`;
    resultField.innerHTML = output;
    errorField.textContent = '';
    console.log(result, num1, num2);

}