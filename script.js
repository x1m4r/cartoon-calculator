const display = document.querySelector('.display');
const buttons = document.querySelector('.buttons');

let currentInput = '0';
let operator = null;
let previousInput = '';
let resetDisplay = false;

function updateDisplay() {
    display.textContent = currentInput;
}

function clear() {
    currentInput = '0';
    operator = null;
    previousInput = '';
    resetDisplay = false;
    updateDisplay();
}

function appendNumber(number) {
    if (currentInput === '0' || resetDisplay) {
        currentInput = number;
        resetDisplay = false;
    } else {
        currentInput += number;
    }
    updateDisplay();
}

function appendDecimal() {
    if (resetDisplay) {
        currentInput = '0.';
        resetDisplay = false;
    } else if (!currentInput.includes('.')) {
        currentInput += '.';
    }
    updateDisplay();
}

function handleOperator(nextOperator) {
    if (operator && !resetDisplay) {
        calculate();
    }
    previousInput = currentInput;
    operator = nextOperator;
    resetDisplay = true;
}

function calculate() {
    let result;
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);

    if (isNaN(prev) || isNaN(current)) return;

    switch (operator) {
        case '+':
            result = prev + current;
            break;
        case '-':
            result = prev - current;
            break;
        case 'x':
            result = prev * current;
            break;
        case '/':
            if (current === 0) {
                currentInput = 'Error';
                operator = null;
                previousInput = '';
                return;
            }
            result = prev / current;
            break;
        default:
            return;
    }
    currentInput = result.toString();
    operator = null;
    previousInput = '';
    resetDisplay = true;
    updateDisplay();
}

buttons.addEventListener('click', (e) => {
    if (!e.target.matches('button')) return;

    const button = e.target;

    if (button.classList.contains('number')) {
        appendNumber(button.textContent);
    } else if (button.classList.contains('operator')) {
        handleOperator(button.textContent);
    } else if (button.classList.contains('decimal')) {
        appendDecimal();
    } else if (button.classList.contains('clear')) {
        clear();
    } else if (button.classList.contains('equals')) {
        calculate();
    }
});

clear(); 