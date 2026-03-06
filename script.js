function Click() {

    let input1 = document.getElementById("value1");
    let input2 = document.getElementById("value2");

    let raw1 = input1.value.trim();
    let raw2 = input2.value.trim();

    raw1 = raw1.replace(",", ".");
    raw2 = raw2.replace(",", ".");

    let operation = document.getElementById("operation").value;

    let error1 = document.getElementById("error1");
    let error2 = document.getElementById("error2");

    let resultBlock = document.getElementById("result");


    error1.innerText = "";
    error2.innerText = "";

    input1.classList.remove("badInput");
    input2.classList.remove("badInput");

    let hasError = false;


    if (raw1 === "") {
        error1.innerText = "Введите число";
        input1.classList.add("badInput");
        hasError = true;
    }
    else if (isNaN(Number(raw1))) {
        error1.innerText = "Это не число";
        input1.classList.add("badInput");
        hasError = true;
    }


    if (raw2 === "") {
        error2.innerText = "Введите число";
        input2.classList.add("badInput");
        hasError = true;
    }
    else if (isNaN(Number(raw2))) {
        error2.innerText = "Это не число";
        input2.classList.add("badInput");
        hasError = true;
    }

    if (hasError) {
        return;
    }

    let value1 = Number(raw1);
    let value2 = Number(raw2);


    if (operation === "/" && value2 === 0) {
        error2.innerText = "Нельзя делить на ноль";
        input2.classList.add("badInput");
        return;
    }

    let result;

    switch (operation) {

        case "+":
            result = value1 + value2;
            break;

        case "-":
            result = value1 - value2;
            break;

        case "*":
            result = value1 * value2;
            break;

        case "/":
            result = value1 / value2;
            break;

    }


    for (let i = 0; i < resultBlock.children.length; i++) {
        resultBlock.children[i].classList.add("old");
    }


    let div = document.createElement("div");

    div.innerText = value1 + " " + operation + " " + value2 + " = " + result;

    resultBlock.appendChild(div);


    while (resultBlock.children.length > 5) {
        resultBlock.removeChild(resultBlock.firstElementChild);
    }

}