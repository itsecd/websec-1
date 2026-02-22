document.addEventListener('DOMContentLoaded', () => {
    const calcBtn = document.getElementById('calcBtn');
    const historyContainer = document.getElementById('historyContainer');
    const currentResult = document.getElementById('currentResult');

    let historyArr = [];

    calcBtn.addEventListener('click', () => {
        const n1 = document.getElementById('num1');
        const n2 = document.getElementById('num2');
        const op = document.getElementById('operation').value;

        n1.classList.remove('error-border');
        n2.classList.remove('error-border');

        const val1 = n1.value.trim();
        const val2 = n2.value.trim();

        if (val1 === '' || isNaN(val1)) {
            n1.classList.add('error-border');
            return;
        }
        if (val2 === '' || isNaN(val2)) {
            n2.classList.add('error-border');
            return;
        }

        const a = parseFloat(val1);
        const b = parseFloat(val2);
        let res;

        if (op === '/' && b === 0) {
            alert("Деление на ноль невозможно!");
            return;
        }

        switch(op) {
            case '+': res = a + b; break;
            case '-': res = a - b; break;
            case '*': res = a * b; break;
            case '/': res = a / b; break;
        }

        const formula = `${a} ${op} ${b} = ${Number(res.toFixed(10))}`;

        if (currentResult.innerText !== "") {
            historyArr.push(currentResult.innerText);
            if (historyArr.length > 1) historyArr.shift();
        }

        historyContainer.innerHTML = historyArr
            .map(item => `<div class="history-item">${item}</div>`)
            .join('');

        currentResult.innerText = formula;
    });
});