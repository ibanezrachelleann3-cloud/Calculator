// Get the display input element where numbers and results show
let display = document.getElementById("display");

// Function to add clicked button's value to the display
function appendValue(value) {
    display.value += value;  // Append the value (number/operator) to the current display
}

// Function to clear the entire display
function clearDisplay() {
    display.value = "";  // Reset display to empty
}

// Function to delete the last character from the display
function deleteLast() {
    display.value = display.value.slice(0, -1);  // Remove last character
}

// Function to calculate the expression currently in the display
function calculateResult() {
    try {
        // Evaluate the expression using eval (be cautious with user input!)
        display.value = eval(display.value);
    } catch {
        // If evaluation fails (invalid expression), show Error
        display.value = "Error";
    }
}
