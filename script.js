function calculate() {
    const num1Input = document.getElementById('num1');
    const num2Input = document.getElementById('num2');

    const num1 = parseFloat(num1Input.value);
    const num2 = parseFloat(num2Input.value);

    let hasInputError = false;
    if (isNaN(num1)) {
        num1Input.classList.add('error');
        hasInputError = true;
    } else {
        num1Input.classList.remove('error');
    }
    if (isNaN(num2)) {
        num2Input.classList.add('error');
        hasInputError = true;
    } else {
        num2Input.classList.remove('error');
    }
    if (hasInputError) {
        alert('Пожалуйста, введите числа в оба поля.');
        return;
    }

    const operation = document.getElementById('operation').value;
    let result;
    switch (operation) {
        case "+": {
            result = num1 + num2;
            break;
        }
        case "-": {
            result = num1 - num2;
            break;
        }
        case "*": {
            result = num1 * num2;
            break;
        }
        case "/": {
            if (Math.abs(num2) < Number.EPSILON) {
                num2Input.classList.add('error');
                alert('Нельзя делить на 0.');
                return;
            }

            result = num1 / num2;
            break;
        }
    }

    const prev_result_field = document.getElementById("previous");
    const result_field = document.getElementById("current");
    prev_result_field.innerHTML = result_field.innerHTML
    result_field.innerHTML = `${num1} ${operation} ${num2} = ${result}`;
}