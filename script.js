const display = document.getElementById('result');

// Append numbers and basic operators
function appendValue(value) {
    display.value += value;
}

// Append scientific functions
function appendOperator(op) {
    display.value += op;
}

// Clear the entire screen
function clearDisplay() {
    display.value = "";
}

// Delete the last character
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// Perform the calculation
function calculate() {
    try {
        let expression = display.value;
        
        // Handle cases where brackets aren't closed
        const openBrackets = (expression.match(/\(/g) || []).length;
        const closeBrackets = (expression.match(/\)/g) || []).length;
        for (let i = 0; i < openBrackets - closeBrackets; i++) {
            expression += ')';
        }

        // Evaluate the string expression
        // eval() can execute JS, here we use it to process the Math functions
        const result = eval(expression);
        
        if (result === undefined || isNaN(result)) {
            display.value = "Error";
        } else {
            // Fix long decimals
            display.value = Number(result.toFixed(8)).toString();
        }
    } catch (error) {
        display.value = "Error";
    }
}

// Allow calculation by pressing "Enter" key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') calculate();
    if (e.key === 'Escape') clearDisplay();
});