const calcBtn = document.querySelector('.calc-btn');
const resultsBox = document.getElementById('results');
const input1 = document.getElementById('num1');
const input2 = document.getElementById('num2');

let lastResult = "";
let currentResult = "";

calcBtn.addEventListener('click', function() {
    // Сброс ошибок и выделения ячеек
    input1.classList.remove('error-field');
    input2.classList.remove('error-field');

    const val1 = input1.value.replace(',', '.').trim();
    const val2 = input2.value.replace(',', '.').trim();
    const op = document.getElementById('operation').value;


    if (val1 === "" || isNaN(val1)) {
        input1.classList.add('error-field');
        showOutput("Ошибка: проверьте число 1", true);
        return;
    }
    if (val2 === "" || isNaN(val2)) {
        input2.classList.add('error-field');
        showOutput("Ошибка: проверьте число 2", true);
        return;
    }

    const n1 = parseFloat(val1);
    const n2 = parseFloat(val2);
    let res, sym;

    switch (op) {
        case '+': res = n1 + n2; sym = '+'; break;
        case '-': res = n1 - n2; sym = '-'; break;
        case '*': res = n1 * n2; sym = '*'; break;
        case '/': 
            if (n2 === 0) {
                input2.classList.add('error-field');
                showOutput("Ошибка: деление на 0", true);
                return;
            }
            res = n1 / n2; sym = '/'; break;
    }

    // текущий результат становится прошлым
    if (currentResult !== "") {
        lastResult = currentResult;
    }
    
    // новый текущий результат
    const formattedRes = Number.isInteger(res) ? res : res.toFixed(3);
    currentResult = `${n1} ${sym} ${n2} = ${formattedRes}`;

    showOutput();
});

function showOutput(errorMessage = "", isError = false) {
    resultsBox.innerHTML = "";

    // Если есть старая операция
    if (lastResult !== "") {
        const p = document.createElement('div');
        p.className = 'prev-res';
        p.textContent = lastResult;
        resultsBox.appendChild(p);
    }

    // Текущий результат или ошибка
    const c = document.createElement('div');
    if (isError) {
        c.textContent = errorMessage;
        c.style.color = "black";
    } else {
        c.className = 'curr-res';
        c.textContent = currentResult;
    }
    resultsBox.appendChild(c);
}