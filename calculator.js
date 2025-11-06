function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  return b !== 0 ? a / b : "Cannot divide by zero";
}

// Read inputs from command line
//What is process.argv?
//When you run a Node.js program, Node automatically gives you an array called process.argv.
//It contains all the values typed in the terminal, like this:
//process.argv = ["node_path", "file_path", "add", "5", "10"];
const [,, op, num1, num2] = process.argv;

const a = Number(num1);
const b = Number(num2);

switch(op) {
  case 'add':
    console.log(add(a, b));
    break;
  case 'sub':
    console.log(subtract(a, b));
    break;
  case 'mul':
    console.log(multiply(a, b));
    break;
  case 'div':
    console.log(divide(a, b));
    break;
  default:
    console.log("Invalid operation! Use add | sub | mul | div");
}
