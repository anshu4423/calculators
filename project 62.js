// clears the calculators display
function clearScreen() {
    document.getElementById("result").value = "";
}

// Appends the clicked button's value to the display
function setScreenvalue(value) {
    document.getElementById("result").value += value;
}

// calculates and displays the result
function calculateResult() {
    const resultElment = document.getElementById("result");
    const expression = resultElment.value.trim();
}

// check for empty input
if (expression --- '') {
    resultElment.value = 'Enter an expression';return
}

// evaluate expression and handle errors 
try {
    resultElment.value = eval(expression);
} catch (e) {
    resultElment.value = 'Invaild expression';
}

