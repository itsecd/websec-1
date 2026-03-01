function calculate() {
    const n1 = document.getElementById('num1');
    const n2 = document.getElementById('num2');
    const op = document.getElementById('operator').value;
    const historyCont = document.getElementById('history');
    const currentCont = document.getElementById('current-res');

    clearError('num1', 'error1');
    clearError('num2', 'error2');

    let v1 = n1.value.trim().replace(/,/g, '.');
    let v2 = n2.value.trim().replace(/,/g, '.');

    let error = false;

    if (v1 === "" || isNaN(v1)) {
        showError('num1', 'error1', v1 === "" ? "Пусто" : "Не число");
        error = true;
    }

    if (v2 === "" || isNaN(v2)) {
        showError('num2', 'error2', v2 === "" ? "Пусто" : "Не число");
        error = true;
    }

    if (error) return;

    let a = parseFloat(v1);
    let b = parseFloat(v2);

    if (op === '/' && b === 0) {
        showError('num2', 'error2', "На 0 нельзя!");
        return;
    }

    let res;
    switch(op) {
        case '+': res = a + b; break;
        case '-': res = a - b; break;
        case '*': res = a * b; break;
        case '/': res = a / b; break;
    }
    
    res = Math.round(res * 10000) / 10000;

    if (currentCont.innerText !== "") {
        const oldEntry = document.createElement('div');
        oldEntry.className = 'history-item';
        oldEntry.innerText = currentCont.innerText;
        historyCont.appendChild(oldEntry);
        
        if (historyCont.children.length > 3) {
            historyCont.removeChild(historyCont.firstChild);
        }
    }

    currentCont.innerText = `${a} ${op} ${b} = ${res}`;
}

function showError(inputId, errorId, message) {
    const input = document.getElementById(inputId);
    const errorDiv = document.getElementById(errorId);
    input.classList.add('invalid');
    errorDiv.innerText = message;
}

function clearError(inputId, errorId) {
    document.getElementById(inputId).classList.remove('invalid');
    document.getElementById(errorId).innerText = '';
}