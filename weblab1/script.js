function buttonOnClick() {
    let number1 = document.getElementById("number1").value;
    let number2 = document.getElementById("number2").value;
    let operation = document.getElementById("operation").value;
    let result = document.getElementById("cur_res").val;
    number1 = parseInt(number1);
    number2 = parseInt(number2);
    document.getElementById("prev_res").innerHTML = document.getElementById("cur_res").innerHTML;
    if(isNaN(number1) || isNaN(number2)){
        let error_msg = "Некорректный ввод."
        document.getElementById("cur_res").innerHTML = error_msg;
        return;
    }
    switch (operation) {
        case "+":
            result = number1 + number2;
            break;
        case "-":
            result = number1 - number2;
            break;
        case "*":
            result = number1 * number2;
            break;
        case "/":
            if(number2 == 0)
            {
                let error_msg = "Деление на ноль"
                document.getElementById("cur_res").innerHTML = error_msg;
                return;
            }
            result = number1 / number2;
            break;
    }
    document.getElementById("cur_res").innerHTML = `${number1} ${operation} ${number2} = ${result}`;
}