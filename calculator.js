let display = document.getElementById('display');
let expression = '';

function appendNumber(number) {
    expression += number;
    updateDisplay();
}

function appendOperator(operator) {
    // Prevent multiple operators in a row
    if (expression && !['+', '-', '*', '/'].includes(expression[expression.length - 1])) {
        expression += operator;
        updateDisplay();
    } else if (expression === '' && operator === '-') {
        // Allow negative numbers
        expression += operator;
        updateDisplay();
    }
}

function appendDecimal() {
    // Prevent multiple decimals in the same number
    const lastNumber = expression.split(/[+\-*/]/).pop();
    if (!lastNumber.includes('.')) {
        if (expression === '') {
            expression = '0.';
        } else if (['+', '-', '*', '/'].includes(expression[expression.length - 1])) {
            expression += '0.';
        } else {
            expression += '.';
        }
        updateDisplay();
    }
}

function backspace() {
    expression = expression.slice(0, -1);
    updateDisplay();
}

function clearDisplay() {
    expression = '';
    updateDisplay();
}

function updateDisplay() {
    display.value = expression;
}

function calculate() {
    try {
        // Evaluate the expression
        const result = eval(expression);
        expression = result.toString();
        updateDisplay();
    } catch (error) {
        display.value = 'Error';
        expression = '';
        setTimeout(() => {
            updateDisplay();
        }, 1500);
    }
}

// Allow keyboard input
document.addEventListener('keydown', (e) => {
    if (e.key >= '0' && e.key <= '9') {
        appendNumber(e.key);
    } else if (['+', '-', '*', '/'].includes(e.key)) {
        e.preventDefault();
        appendOperator(e.key);
    } else if (e.key === '.') {
        e.preventDefault();
        appendDecimal();
    } else if (e.key === 'Enter') {
        e.preventDefault();
        calculate();
    } else if (e.key === 'Backspace') {
        e.preventDefault();
        backspace();
    } else if (e.key === 'Escape') {
        clearDisplay();
    }
});