function performOperation() {
	// Get user input from input fields
	let num1 = parseInt(document.getElementById('input1').value, 10);
	let num2 = parseInt(document.getElementById('input2').value, 10);

	// Check if inputs are valid numbers
	if (!isNaN(num1) && !isNaN(num2)) {
		// Pause execution to inspect num1, num2, and step through each operation
		debugger;

		// Run addition, multiplication, and division in sequence
		const sum = add(num1, num2);
		const product = multiply(num1, num2);
		const quotient = num2 !== 0 ? divide(num1, num2) : 'Cannot divide by zero';

		// Display all results together
		displayResult(
			`Sum: ${sum} | Product: ${product} | Quotient: ${quotient}`
		);
	} else {
		// Pause here too if a character input turns into NaN
		debugger;
		displayResult(`Please enter valid numbers (num1: ${num1}, num2: ${num2})`);
	}
}

function add(a, b) {
	return a + b;
}

function multiply(a, b) {
	return a * b;
}

function divide(a, b) {
	return a / b;
}

function displayResult(message) {
	const resultElement = document.getElementById('result');
	resultElement.textContent = `The result is: ${message}`;
}