// PRACTICE: Greeting module and calculator module
// RUN: node 02-modules/practice.js

const greet = require("./greet"); // load our greeting function
const calc = require("./calculator"); // load the object with four functions

// Task 1 - greet three friends
for (const friend of ["Anu", "Rahul", "Mohan"]) { // for...of visits each item in the list
  console.log(greet(friend)); // greet the current friend
} // end of the loop

// Task 2 - print each result using 20 and 5
console.log("20 + 5 =", calc.add(20, 5)); // 25
console.log("20 - 5 =", calc.subtract(20, 5)); // 15
console.log("20 x 5 =", calc.multiply(20, 5)); // 100
console.log("20 / 5 =", calc.divide(20, 5)); // 4
