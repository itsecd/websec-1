(function () {
  const leftInput = document.getElementById("leftValue");
  const rightInput = document.getElementById("rightValue");
  const operationSelect = document.getElementById("operation");
  const calculateButton = document.getElementById("calculateButton");
  const resultBox = document.getElementById("resultBox");
  const formMessage = document.getElementById("formMessage");

  const errors = {
    left: document.getElementById("leftError"),
    right: document.getElementById("rightError"),
  };

  const history = [
    { text: "123 * 567 = 69741", current: false },
    { text: "123 + 567 = 690", current: true },
  ];

  function parseNumber(input) {
    const raw = input.value.trim();
    const normalized = raw.replace(",", ".");
    const isNumber = /^[+-]?(\d+([.,]\d*)?|[.,]\d+)$/.test(raw);

    if (!raw) {
      return { ok: false, message: "Введите число" };
    }

    if (!isNumber) {
      return { ok: false, message: "Только число: 12, 12.5 или -12" };
    }

    const value = Number(normalized);

    if (!Number.isFinite(value)) {
      return { ok: false, message: "Слишком большое число" };
    }

    return { ok: true, value, label: raw };
  }

  function formatNumber(value) {
    if (Number.isInteger(value)) {
      return String(value);
    }

    return String(Number(value.toFixed(10))).replace(".", ",");
  }

  function setFieldError(input, element, message) {
    input.classList.toggle("is-invalid", Boolean(message));
    element.textContent = message || "";
  }

  function clearErrors() {
    setFieldError(leftInput, errors.left, "");
    setFieldError(rightInput, errors.right, "");
    formMessage.textContent = "";
  }

  function calculate(left, right, operation) {
    switch (operation) {
      case "+":
        return left + right;
      case "-":
        return left - right;
      case "*":
        return left * right;
      case "/":
        return left / right;
      default:
        throw new Error("Неизвестная операция");
    }
  }

  function renderHistory() {
    resultBox.replaceChildren();

    history.forEach((item) => {
      const line = document.createElement("p");
      line.className = item.current
        ? "result-line result-line_current"
        : "result-line result-line_previous";
      line.textContent = item.text;
      resultBox.append(line);
    });
  }

  function appendResult(text) {
    history.forEach((item) => {
      item.current = false;
    });

    history.push({ text, current: true });

    while (history.length > 5) {
      history.shift();
    }

    renderHistory();
  }

  function handleCalculation() {
    clearErrors();

    const left = parseNumber(leftInput);
    const right = parseNumber(rightInput);

    if (!left.ok) {
      setFieldError(leftInput, errors.left, left.message);
    }

    if (!right.ok) {
      setFieldError(rightInput, errors.right, right.message);
    }

    if (!left.ok || !right.ok) {
      formMessage.textContent = "Исправьте подсвеченные поля";
      return;
    }

    const operation = operationSelect.value;

    if (operation === "/" && right.value === 0) {
      setFieldError(rightInput, errors.right, "На ноль делить нельзя");
      formMessage.textContent = "Исправьте подсвеченные поля";
      return;
    }

    const result = calculate(left.value, right.value, operation);
    appendResult(`${left.label} ${operation} ${right.label} = ${formatNumber(result)}`);
  }

  calculateButton.addEventListener("click", handleCalculation);

  [leftInput, rightInput, operationSelect].forEach((element) => {
    element.addEventListener("input", clearErrors);
    element.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        handleCalculation();
      }
    });
  });

  renderHistory();
})();
