import React, { useState } from 'react';
import './Calculator.css';

function Calculator() {
    const [number1, setNumber1] = useState('');
    const [number2, setNumber2] = useState('');
    const [operation, setOperation] = useState('+');
    const [results, setResults] = useState([]);
    const [error, setError] = useState('');

    const isValidNumber = (value) => {
        return value !== '' && !isNaN(parseFloat(value));
    };

    const calculate = () => {
        setError('');

        if (!isValidNumber(number1) || !isValidNumber(number2)) {
            setError('ОШИБКА: введите корректные числа в оба поля');
            return;
        }

        
        const num1 = parseFloat(number1);
        const num2 = parseFloat(number2);
        let result;

        
        switch (operation) {
            case '+':
                result = num1 + num2;
                break;
            case '-':
                result = num1 - num2;
                break;
            case '*':
                result = num1 * num2;
                break;
            case '/':
                if (num2 === 0) {
                    setError('ОШИБКА: деление на ноль невозможно');
                    return;
                }
                result = num1 / num2;
                break;
            default:
                result = 0;
        }


        const newResult = `${num1} ${operation} ${num2} = ${result}`;
        setResults([...results, newResult]);
    };


    
    return (
        <div className="calculator-container">
            <div className="calculator-box">
                {}
                <div className="input-row">
                    <input
                        type="text"
                        value={number1}
                        onChange={(e) => setNumber1(e.target.value)}
                        placeholder="Введите число"
                        className="number-input"
                    />

                    {}
                    <select
                        value={operation}
                        onChange={(e) => setOperation(e.target.value)}
                        className="operation-select"
                    >
                        <option value="+">+</option>
                        <option value="-">−</option>
                        <option value="*">×</option>
                        <option value="/">÷</option>
                    </select>

                    {}
                    <input
                        type="text"
                        value={number2}
                        onChange={(e) => setNumber2(e.target.value)}
                        placeholder="Введите число"
                        className="number-input"
                    />
                </div>

                {}
                <button onClick={calculate} className="calculate-button">
                    подсчитать
                </button>

                { }
                <div className="results-box">
                    {error && <div className="error-message">{error}</div>}

                    {results.length === 0 && !error && (
                        <div className="placeholder-text">
                            Результаты вычислений появятся здесь
                        </div>
                    )}

                    {results.map((result, index) => (
                        <div key={index} className="result-item">
                            {result}
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
}

export default Calculator;