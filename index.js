const fs = require('fs');
const path = require('path');
const calculator = require('./my_module/calculator')
const colors = require('colors');

const a = 12
const b = 14

console.log("Registration Number : BD/2025/TC3/058".green);

console.log(`Adding ${a} + ${b} = ${calculator.add(a, b)}`.blue);
console.log(`Subtracting ${a} - ${b} = ${calculator.subtract(a, b)}`.green);
console.log(`Multiplying ${a} * ${b} = ${calculator.multiply(a, b)}`.yellow);
console.log(`Dividing ${a} / ${b} = ${calculator.divide(a, b)}`.red);


const logFile = path.join(__dirname, 'calc-log.txt');

const logMessage = `Results => Add: ${calculator.add(a, b)}, Subtract: ${calculator.subtract(a, b)}, Multiply: ${calculator.multiply(a, b)}, Divide: ${calculator.divide(a, b)}\n`;

fs.appendFile(logFile, logMessage, (err) => {
    if (err) throw err;
    console.log("The results were logged to calc-log.txt");
});
